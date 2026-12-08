export const PHONE = "+502 5788 6144";
export const EMAIL = "realdanii135@gmail.com";
export const LOCATION = "Guatemala";

export const LINKEDIN_URL = "https://www.linkedin.com/in/nestor-montenegro";
export const GITHUB_URL = "https://github.com/nestord23";

export const toTelLink = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;
export const toMailLink = (email: string) => `mailto:${email}`;
