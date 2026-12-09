// ==================================================
// ELEGANZA - FASHION STORE
// CONFIGURAÇÃO DO SUPABASE
// ==================================================

// ==================================================
// 01 - IMPORTAÇÃO DA BIBLIOTECA
// ==================================================

import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// ==================================================
// 02 - CONFIGURAÇÕES DO PROJETO
// ==================================================

const SUPABASE_URL =
    "https://wpzrlsfjxbdrzfqsrjjw.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_Yc3nAClvui1fwEiP0R9LSQ_dQeH2C-s";

// ==================================================
// 03 - CRIAÇÃO DO CLIENTE SUPABASE
// ==================================================

const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// ==================================================
// 04 - EXPORTAÇÃO DO CLIENTE
// ==================================================

export { supabase };