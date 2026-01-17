export type Language = 'en' | 'ar';

export interface Treatment {
  instruction: string;
}

export interface DiagnosisResponse {
  crop_name: string;
  is_plant: boolean;
  disease_name: string;
  health_status: 'healthy' | 'infected' | 'unknown';
  confidence_score: number;
  severity: 'low' | 'medium' | 'high' | 'none';
  description: string;
  symptoms: string[];
  treatments: {
    organic: string[];
    chemical: string[];
    prevention: string[];
    home_remedies: string[];
  };
  safety_warning?: string;
}

export interface UIConstants {
  [key: string]: {
    [lang in Language]: string;
  };
}