// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { authenticateRequest, isMerchantAuth, isBusinessAuth } from '@/lib/auth/middleware';
import {
  getSupportedWalletsForBusiness,
  verifyBusinessAccess,
  walletToSupportedCoin,
} from '@/lib/wallets/supported-coins';

/**
 * GET /api/supported-coins
 * 
 * Returns the list of supported cryptocurrencies configured for a business.
 * Business wallets win. If a business wallet is not configured for a
 * cryptocurrency, the merchant-level global wallet is used as a fallback.
 * 
 * Authentication:
 * - API Key: Business ID is derived from the API key. If business_id is
 *   provided, it must match the API key's business.
 * - JWT: Requires business_id query parameter
 * 
 * Query Parameters:
 * - business_id (required for JWT auth): The business UUID
 * - active_only (optional): If "true", only return active wallets
 * 
 * Response:
 * {
 *   success: true,
 *   coins: [{ symbol, name, is_active, has_wallet, wallet_source }],
 *   business_id: string,
 *   total: number
 * }
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { success: false, error: 'Server configuration error' },
        { status: 500 }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Authenticate request
    const authHeader = request.headers.get('authorization');
    const authResult = await authenticateRequest(supabase, authHeader);

    if (!authResult.success || !authResult.context) {
      return NextResponse.json(
        { success: false, error: authResult.error || 'Authentication required' },
        { status: 401 }
      );
    }

    // Parse query parameters
    const { searchParams } = new URL(request.url);
    const queryBusinessId = searchParams.get('business_id');
    const activeOnly = searchParams.get('active_only') === 'true';

    // Resolve business ID based on auth type
    let businessId: string;
    let merchantId: string;

    if (isBusinessAuth(authResult.context)) {
      // API key auth - business ID comes from the API key
      if (queryBusinessId && queryBusinessId !== authResult.context.businessId) {
        return NextResponse.json(
          { success: false, error: 'business_id does not match API key scope' },
          { status: 403 }
        );
      }
      businessId = authResult.context.businessId;
      merchantId = authResult.context.merchantId;
    } else if (isMerchantAuth(authResult.context)) {
      // JWT auth - business ID must be provided in query params
      if (!queryBusinessId) {
        return NextResponse.json(
          { success: false, error: 'business_id is required when using JWT authentication' },
          { status: 400 }
        );
      }
      businessId = queryBusinessId;
      merchantId = authResult.context.merchantId;
    } else {
      return NextResponse.json(
        { success: false, error: 'Invalid authentication context' },
        { status: 401 }
      );
    }

    // Verify business belongs to merchant. This also guards API key contexts
    // where callers pass an explicit business_id.
    const access = await verifyBusinessAccess(supabase, businessId, merchantId);
    if (!access.ok) {
      return NextResponse.json(
        { success: false, error: access.error },
        { status: access.status ?? 404 }
      );
    }

    const walletResult = await getSupportedWalletsForBusiness(
      supabase,
      businessId,
      merchantId,
      activeOnly,
    );
    if (walletResult.error) {
      console.error('Error fetching wallets:', walletResult.error);
      return NextResponse.json(
        { success: false, error: 'Failed to fetch supported coins' },
        { status: 500 }
      );
    }

    const coins = (walletResult.wallets || []).map(walletToSupportedCoin);

    return NextResponse.json(
      {
        success: true,
        coins,
        business_id: businessId,
        merchant_id: merchantId,
        total: coins.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Supported coins error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
