
/* =====================================================
   SHREE SURYODAYA SECONDARY SCHOOL
   SUPABASE CONFIGURATION
===================================================== */

const SUPABASE_URL = "https://txnkspvsolnsduqgbpgl.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_caE6d1pQSHfq3Ox0VmNALA_LeMxaCse";

const SCHOOL_NAME = "Shree Suryodaya Secondary School";

const SCHOOL_ADDRESS = "Masina, Rural Municipality-4, Rolpa, Nepal";

/* Initialize Supabase globally */

if (!window.supabase) {
  console.error("Supabase library could not be loaded.");
} else {
  window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
  );
}
