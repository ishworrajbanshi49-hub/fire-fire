import { useCallback, useEffect, useState } from 'react';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoginView } from './components/LoginView';
import { MyOrdersModal } from './components/MyOrdersModal';
import { OrderModal } from './components/OrderModal';
import { OwnerPanelModal } from './components/OwnerPanelModal';
import { OwnerPinModal } from './components/OwnerPinModal';
import { ReceiptLightboxModal } from './components/ReceiptLightboxModal';
import { StoreView } from './components/StoreView';
import { ToastContainer } from './components/ToastContainer';
import { DEFAULT_CONFIG, OWNER_EMAIL } from './constants';
import {
  clampString,
  getSupabaseErrorMessage,
  isMissingTableError,
  isOAuthProviderEnabled,
  supabase
} from './supabase';
import type {
  AuthActionType,
  AuthProviderName,
  GameKey,
  GameTitle,
  OrderStatus,
  PackageItem,
  StoreConfig,
  ToastItem,
  TopUpOrder,
  UserActivity,
  UserSession
} from './types';

function detectProviderName(sbUser: SupabaseUser): AuthProviderName {
  const provider = sbUser.app_metadata?.provider;
  if (provider === 'google') return 'Gmail';
  if (provider === 'facebook') return 'Facebook';
  return 'Email/Password';
}

function toUserSession(sbUser: SupabaseUser): UserSession {
  const metaName =
    (sbUser.user_metadata?.full_name as string | undefined) ||
    (sbUser.user_metadata?.name as string | undefined);
  const email = sbUser.email || 'user@gmail.com';
  return {
    uid: sbUser.id,
    name: metaName || email.split('@')[0] || 'Player',
    email,
    emailVerified: Boolean(sbUser.email_confirmed_at),
    provider: detectProviderName(sbUser)
  };
}

interface OrderRow {
  id: string;
  order_id: string;
  user_id: string;
  customer_email: string;
  customer_name: string;
  game: GameTitle;
  package_name: string;
  price: number;
  player_uid: string;
  player_name: string;
  screenshot: string;
  status: OrderStatus;
  created_at_label: string;
  created_at_ms: number;
}

function mapOrderRow(row: OrderRow): TopUpOrder {
  return {
    docId: row.id,
    orderId: row.order_id,
    userId: row.user_id,
    customerEmail: row.customer_email,
    customerName: row.customer_name,
    game: row.game,
    packageName: row.package_name,
    price: Number(row.price),
    playerUid: row.player_uid,
    playerName: row.player_name,
    screenshot: row.screenshot,
    status: row.status,
    createdAtLabel: row.created_at_label,
    createdAtMs: Number(row.created_at_ms)
  };
}

interface UserRow {
  id: string;
  name: string;
  email: string;
  provider: AuthProviderName;
  last_action: AuthActionType;
  last_login_at: string;
  last_login_ms: number;
}

function mapUserRow(row: UserRow): UserActivity {
  return {
    docId: row.id,
    uid: row.id,
    name: row.name,
    email: row.email,
    provider: row.provider,
    lastAction: row.last_action,
    lastLoginAt: row.last_login_at,
    lastLoginMs: Number(row.last_login_ms)
  };
}

function StorefrontApp() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<UserSession | null>(null);
  const [storeConfig, setStoreConfig] = useState<StoreConfig>(DEFAULT_CONFIG);
  const [myOrders, setMyOrders] = useState<TopUpOrder[]>([]);
  const [ownerOrders, setOwnerOrders] = useState<TopUpOrder[]>([]);
  const [ownerUsers, setOwnerUsers] = useState<UserActivity[]>([]);
  const [schemaMissing, setSchemaMissing] = useState(false);

  const [isAuthBusy, setIsAuthBusy] = useState(false);
  const [isOrderBusy, setIsOrderBusy] = useState(false);
  const [isSavingConfig, setIsSavingConfig] = useState(false);

  const [selectedOrderTarget, setSelectedOrderTarget] = useState<{
    gameTitle: GameTitle;
    pkg: PackageItem;
  } | null>(null);
  const [isMyOrdersOpen, setIsMyOrdersOpen] = useState(false);
  const [isOwnerPinOpen, setIsOwnerPinOpen] = useState(false);
  const [isOwnerPanelOpen, setIsOwnerPanelOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [oauthNotice, setOauthNotice] = useState<string | null>(null);
  const [oauthContinueUrl, setOauthContinueUrl] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback(
    (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const isOwner =
    Boolean(user) &&
    user!.email.toLowerCase() === OWNER_EMAIL.toLowerCase() &&
    user!.emailVerified;

  // Load Store Config once on boot
  const fetchStoreConfig = useCallback(async () => {
    const { data, error } = await supabase
      .from('store_config')
      .select('site_name, address, esewa_name, esewa_number, whatsapp, email, quote')
      .eq('id', 'storeConfig')
      .maybeSingle();

    if (error) {
      if (isMissingTableError(error)) {
        setSchemaMissing(true);
      }
      return;
    }

    setSchemaMissing(false);
    if (data) {
      setStoreConfig({
        siteName: data.site_name || DEFAULT_CONFIG.siteName,
        address: data.address || DEFAULT_CONFIG.address,
        esewaName: data.esewa_name || DEFAULT_CONFIG.esewaName,
        esewaNumber: data.esewa_number || DEFAULT_CONFIG.esewaNumber,
        whatsapp: data.whatsapp || DEFAULT_CONFIG.whatsapp,
        email: data.email || DEFAULT_CONFIG.email,
        quote: data.quote || DEFAULT_CONFIG.quote
      });
    }
  }, []);

  useEffect(() => {
    void fetchStoreConfig();
  }, [fetchStoreConfig]);

  useEffect(() => {
    document.title = storeConfig.siteName;
  }, [storeConfig.siteName]);

  // Escape key closes active modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else if (selectedOrderTarget) {
          setSelectedOrderTarget(null);
        } else if (isMyOrdersOpen) {
          setIsMyOrdersOpen(false);
        } else if (isOwnerPinOpen) {
          setIsOwnerPinOpen(false);
        } else if (isOwnerPanelOpen) {
          setIsOwnerPanelOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage, selectedOrderTarget, isMyOrdersOpen, isOwnerPinOpen, isOwnerPanelOpen]);

  const recordUserActivity = useCallback(
    async (
      session: UserSession,
      providerName: AuthProviderName,
      actionType: AuthActionType
    ) => {
      const nowStr = new Date().toLocaleString('ne-NP', {
        dateStyle: 'medium',
        timeStyle: 'short'
      });
      const payload = {
        id: session.uid,
        name: clampString(session.name || 'Player', 100),
        email: clampString(session.email, 254),
        provider: providerName,
        last_action: actionType,
        last_login_at: clampString(nowStr, 80),
        last_login_ms: Date.now(),
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase.from('users').upsert(payload, { onConflict: 'id' });
      if (error) {
        if (isMissingTableError(error)) {
          setSchemaMissing(true);
        } else {
          console.warn('User activity sync notice:', error.message);
        }
      }
    },
    []
  );

  // Supabase Auth session listener
  useEffect(() => {
    let mounted = true;

    const initSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (!mounted) return;
      if (data.session?.user) {
        const sessionUser = toUserSession(data.session.user);
        setUser(sessionUser);
      } else {
        setUser(null);
      }
      setAuthReady(true);
    };

    void initSession();

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        const nextUser = toUserSession(session.user);
        setUser(nextUser);
        if (event === 'SIGNED_IN' && nextUser.provider !== 'Email/Password') {
          void recordUserActivity(nextUser, nextUser.provider, 'Login');
        }
      } else {
        setUser(null);
        setMyOrders([]);
        setOwnerOrders([]);
        setOwnerUsers([]);
      }
      setAuthReady(true);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [recordUserActivity]);

  // Customer My Orders fetch + Realtime subscription
  const uid = user?.uid;
  const fetchMyOrders = useCallback(async (currentUid: string) => {
    const { data, error } = await supabase
      .from('orders')
      .select(
        'id, order_id, user_id, customer_email, customer_name, game, package_name, price, player_uid, player_name, screenshot, status, created_at_label, created_at_ms'
      )
      .eq('user_id', currentUid)
      .order('created_at_ms', { ascending: false })
      .limit(50);

    if (error) {
      if (isMissingTableError(error)) {
        setSchemaMissing(true);
      }
      return;
    }
    setSchemaMissing(false);
    setMyOrders(((data as OrderRow[]) || []).map(mapOrderRow));
  }, []);

  useEffect(() => {
    if (!authReady || !uid) return;
    void fetchMyOrders(uid);

    const channel = supabase
      .channel(`my-orders-${uid}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders', filter: `user_id=eq.${uid}` },
        () => {
          void fetchMyOrders(uid);
        }
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [authReady, uid, fetchMyOrders]);

  // Owner Panel fetch + Realtime subscription
  const fetchOwnerData = useCallback(async () => {
    const [ordersRes, usersRes] = await Promise.all([
      supabase
        .from('orders')
        .select(
          'id, order_id, user_id, customer_email, customer_name, game, package_name, price, player_uid, player_name, screenshot, status, created_at_label, created_at_ms'
        )
        .order('created_at_ms', { ascending: false })
        .limit(100),
      supabase
        .from('users')
        .select('id, name, email, provider, last_action, last_login_at, last_login_ms')
        .order('last_login_ms', { ascending: false })
        .limit(100)
    ]);

    if (ordersRes.error) {
      if (isMissingTableError(ordersRes.error)) {
        setSchemaMissing(true);
      } else {
        pushToast(getSupabaseErrorMessage(ordersRes.error), 'error');
      }
    } else {
      setSchemaMissing(false);
      setOwnerOrders(((ordersRes.data as OrderRow[]) || []).map(mapOrderRow));
    }

    if (usersRes.error) {
      if (isMissingTableError(usersRes.error)) {
        setSchemaMissing(true);
      }
    } else {
      setOwnerUsers(((usersRes.data as UserRow[]) || []).map(mapUserRow));
    }
  }, [pushToast]);

  useEffect(() => {
    if (!authReady || !isOwner || !isOwnerPanelOpen) return;
    void fetchOwnerData();

    const channel = supabase
      .channel('owner-live-panel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
        void fetchOwnerData();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'users' }, () => {
        void fetchOwnerData();
      })
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [authReady, isOwner, isOwnerPanelOpen, fetchOwnerData]);

  // Auth Handlers
  const startOAuthFlow = async (provider: 'google' | 'facebook', label: string) => {
    setIsAuthBusy(true);
    setOauthNotice(null);
    setOauthContinueUrl(null);
    try {
      const enabled = await isOAuthProviderEnabled(provider);
      if (!enabled) {
        const msg = `Supabase मा ${label} Login अन (Enable) गरिएको छैन। तुरुन्तै लगइन गर्न तल Gmail/Email र Password बाट Create New Account वा Login गर्नुहोस् (वा Supabase Auth Providers मा ${label} अन गर्नुहोस्)।`;
        setOauthNotice(msg);
        pushToast(`${label} Provider Supabase मा Enable गरिएको छैन — तल Email/Password बाट लगइन गर्नुहोस्।`, 'warning');
        return;
      }

      const inIframe = window.self !== window.top;
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: window.location.origin,
          skipBrowserRedirect: inIframe
        }
      });

      if (error) {
        pushToast(getSupabaseErrorMessage(error), 'error');
        return;
      }

      if (inIframe && data?.url) {
        setOauthContinueUrl(data.url);
        setOauthNotice(`${label} लगइन पूरा गर्न तलको "Continue in New Tab" बटन क्लिक गर्नुहोस्।`);
      }
    } catch (err) {
      pushToast(getSupabaseErrorMessage(err), 'error');
    } finally {
      setIsAuthBusy(false);
    }
  };

  const handleGoogleLogin = async () => {
    await startOAuthFlow('google', 'Google');
  };

  const handleFacebookLogin = async () => {
    await startOAuthFlow('facebook', 'Facebook');
  };

  const handleEmailLogin = async (email: string, password: string) => {
    setIsAuthBusy(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password
      });
      if (error) {
        pushToast(getSupabaseErrorMessage(error), 'error');
        return;
      }
      if (data.user) {
        const session = toUserSession(data.user);
        setUser(session);
        await recordUserActivity(session, 'Email/Password', 'Login');
        pushToast(`स्वागत छ, ${session.name}!`);
      }
    } catch (err) {
      pushToast(getSupabaseErrorMessage(err), 'error');
    } finally {
      setIsAuthBusy(false);
    }
  };

  const handleCreateAccount = async (name: string, email: string, password: string) => {
    setIsAuthBusy(true);
    try {
      const cleanName = clampString(name, 100);
      const cleanEmail = email.trim();
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: { full_name: cleanName },
          emailRedirectTo: window.location.origin
        }
      });

      if (error) {
        pushToast(getSupabaseErrorMessage(error), 'error');
        return;
      }

      if (data.user && data.session) {
        const session = toUserSession(data.user);
        setUser(session);
        await recordUserActivity(session, 'Email/Password', 'Sign Up');
        pushToast(`स्वागत छ, ${cleanName}! अकाउन्ट सफलतापूर्वक बन्यो।`);
      } else if (data.user) {
        pushToast(
          `अकाउन्ट बन्यो! कृपया ${cleanEmail} मा पठाइएको Confirmation Link क्लिक गर्नुहोस् र Login गर्नुहोस्।`,
          'warning'
        );
      }
    } catch (err) {
      pushToast(getSupabaseErrorMessage(err), 'error');
    } finally {
      setIsAuthBusy(false);
    }
  };

  const handleForgotPassword = async (email: string) => {
    if (!email.trim()) {
      pushToast('पासवर्ड रिसेट गर्न पहिले Email ID लेख्नुहोस्।', 'warning');
      return;
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: window.location.origin
    });
    if (error) {
      pushToast(getSupabaseErrorMessage(error), 'error');
      return;
    }
    pushToast(`${email.trim()} मा Password Reset लिङ्क पठाइएको छ!`);
  };

  const handleResendVerification = async () => {
    if (!user?.email) return;
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: user.email
    });
    if (error) {
      pushToast(getSupabaseErrorMessage(error), 'error');
      return;
    }
    pushToast('Verification इमेल पुनः पठाइयो!');
  };

  const handleRefreshVerification = async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      pushToast(getSupabaseErrorMessage(error), 'error');
      return;
    }
    if (data.user) {
      const refreshed = toUserSession(data.user);
      setUser(refreshed);
      if (refreshed.emailVerified) {
        await recordUserActivity(refreshed, refreshed.provider, 'Sign Up');
        pushToast('इमेल प्रमाणित भयो! अब तपाईं अर्डर गर्न सक्नुहुन्छ।');
      } else {
        pushToast('अझै Verify भएको छैन। कृपया इमेल Inbox/Spam चेक गर्नुहोस्।', 'warning');
      }
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      pushToast(getSupabaseErrorMessage(error), 'error');
      return;
    }
    setIsOwnerPanelOpen(false);
    setIsMyOrdersOpen(false);
    setSelectedOrderTarget(null);
    pushToast('तपाईं लगआउट हुनुभयो।', 'warning');
  };

  // Store Actions
  const handleSelectPackage = (game: GameKey, pkg: PackageItem) => {
    setSelectedOrderTarget({
      gameTitle: game === 'ff' ? 'Free Fire' : 'PUBG Mobile',
      pkg
    });
  };

  const handleCopyEsewa = () => {
    const num = storeConfig.esewaNumber;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(num)
        .then(() => pushToast(`eSewa Number ${num} कपी भयो!`))
        .catch(() => pushToast(`eSewa Number: ${num}`));
    } else {
      pushToast(`eSewa Number: ${num}`);
    }
  };

  const handleSubmitOrder = async (payload: {
    playerUid: string;
    playerName: string;
    screenshot: string;
  }) => {
    if (!user || !selectedOrderTarget) return;
    setIsOrderBusy(true);

    const orderCode = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const nowStr = new Date().toLocaleString('ne-NP', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });

    const newOrder = {
      order_id: orderCode,
      user_id: user.uid,
      customer_email: clampString(user.email, 254),
      customer_name: clampString(user.name, 100),
      game: selectedOrderTarget.gameTitle,
      package_name: clampString(selectedOrderTarget.pkg.name, 100),
      price: Number(selectedOrderTarget.pkg.price),
      player_uid: clampString(payload.playerUid, 64),
      player_name: clampString(payload.playerName, 64),
      screenshot: payload.screenshot.slice(0, 350000),
      status: 'Pending' as const,
      created_at_label: clampString(nowStr, 80),
      created_at_ms: Date.now()
    };

    try {
      const { error } = await supabase.from('orders').insert(newOrder);
      if (error) {
        if (isMissingTableError(error)) setSchemaMissing(true);
        pushToast(getSupabaseErrorMessage(error), 'error');
        return;
      }

      await fetchMyOrders(user.uid);
      setSelectedOrderTarget(null);
      pushToast(`Order Confirmed! (${orderCode}) — Status: Pending`);
      setIsMyOrdersOpen(true);
    } finally {
      setIsOrderBusy(false);
    }
  };

  // Owner Panel Actions
  const handleOpenOwnerPanel = () => {
    if (isOwner) {
      setIsOwnerPanelOpen(true);
    } else {
      setIsOwnerPinOpen(true);
    }
  };

  const handleOwnerEmailSignInFromPin = async (email: string, password: string) => {
    if (email.trim().toLowerCase() !== OWNER_EMAIL.toLowerCase()) {
      pushToast(`कृपया Owner Email (${OWNER_EMAIL}) प्रयोग गर्नुहोस्।`, 'error');
      return;
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password
    });
    if (error) {
      pushToast(getSupabaseErrorMessage(error), 'error');
      return;
    }
    if (data.user) {
      const session = toUserSession(data.user);
      setUser(session);
      await recordUserActivity(session, 'Email/Password', 'Login');
      setIsOwnerPinOpen(false);
      setIsOwnerPanelOpen(true);
      pushToast('Owner Control Panel अनलक भयो!');
    }
  };

  const handleOwnerGoogleSignInFromPin = async () => {
    await handleGoogleLogin();
  };

  const handleUpdateOrderStatus = async (
    docId: string,
    orderId: string,
    status: OrderStatus
  ) => {
    const { error } = await supabase
      .from('orders')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', docId);

    if (error) {
      pushToast(getSupabaseErrorMessage(error), 'error');
      return;
    }
    await fetchOwnerData();
    if (uid) await fetchMyOrders(uid);
    pushToast(`Order ${orderId} लाई ${status} गरियो!`);
  };

  const handleResetOrders = async () => {
    const { error } = await supabase
      .from('orders')
      .delete()
      .gte('created_at_ms', 0);

    if (error) {
      pushToast(getSupabaseErrorMessage(error), 'error');
      return;
    }
    await fetchOwnerData();
    if (uid) await fetchMyOrders(uid);
    pushToast('सबै अर्डर डाटा रिसेट गरियो।', 'warning');
  };

  const handleSaveConfig = async (nextConfig: StoreConfig) => {
    setIsSavingConfig(true);
    const sanitized = {
      id: 'storeConfig',
      site_name: clampString(nextConfig.siteName, 100),
      address: clampString(nextConfig.address, 160),
      esewa_name: clampString(nextConfig.esewaName, 80),
      esewa_number: clampString(nextConfig.esewaNumber, 20),
      whatsapp: clampString(nextConfig.whatsapp, 20),
      email: clampString(nextConfig.email, 120),
      quote: clampString(nextConfig.quote, 400),
      updated_at: new Date().toISOString()
    };

    try {
      const { error } = await supabase
        .from('store_config')
        .upsert(sanitized, { onConflict: 'id' });
      if (error) {
        if (isMissingTableError(error)) setSchemaMissing(true);
        pushToast(getSupabaseErrorMessage(error), 'error');
        return;
      }
      setStoreConfig({
        siteName: sanitized.site_name,
        address: sanitized.address,
        esewaName: sanitized.esewa_name,
        esewaNumber: sanitized.esewa_number,
        whatsapp: sanitized.whatsapp,
        email: sanitized.email,
        quote: sanitized.quote
      });
      pushToast('Configuration Supabase मा सेभ भयो!');
    } finally {
      setIsSavingConfig(false);
    }
  };

  const handleResetConfig = async () => {
    await handleSaveConfig(DEFAULT_CONFIG);
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#090B10] flex items-center justify-center text-slate-300 text-sm">
        Loading {storeConfig.siteName}...
      </div>
    );
  }

  return (
    <>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {!user ? (
        <LoginView
          config={storeConfig}
          isSubmitting={isAuthBusy}
          oauthNotice={oauthNotice}
          oauthContinueUrl={oauthContinueUrl}
          onGoogleLogin={handleGoogleLogin}
          onFacebookLogin={handleFacebookLogin}
          onEmailLogin={handleEmailLogin}
          onCreateAccount={handleCreateAccount}
          onForgotPassword={handleForgotPassword}
          onOpenOwnerPin={handleOpenOwnerPanel}
        />
      ) : (
        <StoreView
          user={user}
          config={storeConfig}
          myOrdersCount={myOrders.length}
          isOwner={isOwner}
          onSelectPackage={handleSelectPackage}
          onOpenMyOrders={() => setIsMyOrdersOpen(true)}
          onOpenOwnerPanel={handleOpenOwnerPanel}
          onLogout={handleLogout}
          onResendVerification={handleResendVerification}
          onRefreshVerification={handleRefreshVerification}
        />
      )}

      <OrderModal
        isOpen={Boolean(selectedOrderTarget)}
        gameTitle={selectedOrderTarget?.gameTitle || 'Free Fire'}
        pkg={selectedOrderTarget?.pkg || null}
        config={storeConfig}
        isSubmitting={isOrderBusy}
        onClose={() => setSelectedOrderTarget(null)}
        onCopyEsewa={handleCopyEsewa}
        onNotify={pushToast}
        onSubmitOrder={handleSubmitOrder}
      />

      <MyOrdersModal
        isOpen={isMyOrdersOpen}
        orders={myOrders}
        onClose={() => setIsMyOrdersOpen(false)}
        onViewReceipt={(img) => setLightboxImage(img)}
      />

      <OwnerPinModal
        isOpen={isOwnerPinOpen}
        onClose={() => setIsOwnerPinOpen(false)}
        onOwnerEmailSignIn={handleOwnerEmailSignInFromPin}
        onOwnerGoogleSignIn={handleOwnerGoogleSignInFromPin}
        onError={(msg) => pushToast(msg, 'error')}
        onSuccess={(msg) => pushToast(msg, 'success')}
      />

      <OwnerPanelModal
        isOpen={isOwnerPanelOpen}
        orders={ownerOrders}
        users={ownerUsers}
        config={storeConfig}
        schemaMissing={schemaMissing}
        isSavingConfig={isSavingConfig}
        onClose={() => setIsOwnerPanelOpen(false)}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onResetOrders={handleResetOrders}
        onSaveConfig={handleSaveConfig}
        onResetConfig={handleResetConfig}
        onRefreshData={fetchOwnerData}
        onNotify={pushToast}
        onViewReceipt={(img) => setLightboxImage(img)}
      />

      <ReceiptLightboxModal
        imageSrc={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StorefrontApp />
    </ErrorBoundary>
  );
}
