import { createClient } from '@supabase/supabase-js';

declare const process: {
  env: {
    EXPO_PUBLIC_SUPABASE_URL?: string;
    EXPO_PUBLIC_SUPABASE_ANON_KEY?: string;
  };
};

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase credentials not found in environment variables');
}

export const supabase = createClient(
  supabaseUrl || '',
  supabaseKey || ''
);

export type Product = {
  id: string;
  gencode: string;
  code_interne: string;
  designation: string;
  designation_ar?: string;
  prix_ttc: number;
  prix_promo?: number;
  en_promotion: boolean;
  taux_tva: number;
  unite: string;
  categorie?: string;
  sous_categorie?: string;
  image_url?: string;
  origine?: string;
  poids?: string;
  marque?: string;
  filiere_m: boolean;
  nouveau: boolean;
  nutrition?: {
    energie?: string;
    fibres?: string;
    vitamine_c?: string;
    proteines?: string;
  };
  description?: string;
};

export type Category = {
  id: string;
  nom: string;
  nom_ar?: string;
  icon: string;
  count: number;
  color: string;
};
