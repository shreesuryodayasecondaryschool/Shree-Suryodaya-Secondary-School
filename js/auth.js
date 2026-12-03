
/* =====================================================
   SHREE SURYODAYA SECONDARY SCHOOL
   AUTHENTICATION SYSTEM
   Supabase Auth
===================================================== */

/* -------------------------------
   EMAIL SIGN UP
-------------------------------- */

async function signUpWithEmail(email, password, fullName) {
  const { data, error } = await supabaseClient.auth.signUp({
    email: email,
    password: password,
    options: {
      data: {
        full_name: fullName
      }
    }
  });

  if (error) throw error;
  return data;
}

/* -------------------------------
   EMAIL LOGIN
-------------------------------- */

async function signInWithEmail(email, password) {
  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email: email,
    password: password
  });

  if (error) throw error;
  return data;
}

/* -------------------------------
   GOOGLE LOGIN
-------------------------------- */

async function signInWithGoogle() {
  const { data, error } = await supabaseClient.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: window.location.origin + "/"
    }
  });

  if (error) throw error;
  return data;
}

/* -------------------------------
   FACEBOOK LOGIN
-------------------------------- */

async function signInWithFacebook() {
  const { data, error } = await supabaseClient.auth.signInWithOAuth({
    provider: "facebook",
    options: {
      redirectTo: window.location.origin + "/"
    }
  });

  if (error) throw error;
  return data;
}

/* -------------------------------
   MOBILE NUMBER OTP
-------------------------------- */

async function signInWithMobile(phone) {
  const { data, error } = await supabaseClient.auth.signInWithOtp({
    phone: phone
  });

  if (error) throw error;
  return data;
}

/* -------------------------------
   VERIFY MOBILE OTP
-------------------------------- */

async function verifyMobileOTP(phone, token) {
  const { data, error } = await supabaseClient.auth.verifyOtp({
    phone: phone,
    token: token,
    type: "sms"
  });

  if (error) throw error;
  return data;
}

/* -------------------------------
   CURRENT USER
-------------------------------- */

async function getCurrentUser() {
  const { data, error } = await supabaseClient.auth.getUser();

  if (error) throw error;
  return data.user;
}

/* -------------------------------
   USER SESSION
-------------------------------- */

async function getUserSession() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) throw error;
  return data.session;
}

/* -------------------------------
   LOGOUT
-------------------------------- */

async function signOutUser() {
  const { error } = await supabaseClient.auth.signOut();

  if (error) throw error;

  window.location.href = "/";
}
