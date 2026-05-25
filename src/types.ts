export interface LuxePinVersion {
  image_prompt: string;
  title: string;
  subtitle: string;
  cta: string;
  description: string;
  hashtags: string[];
}

export interface LuxePinWithoutText {
  image_prompt: string;
}

export interface LuxePin {
  format: string;
  dimensions: string;
  version_with_text: LuxePinVersion;
  version_without_text: LuxePinWithoutText;
}

export interface LuxePinSet {
  agent: string;
  concept: string;
  colorPalette: string[];
  pins: LuxePin[];
  usageTips: {
    pinterest: string;
    website: string;
    ads: string;
  };
  conversionTips: string;
}
