
export interface signupPayload {
  name: string;
  email: string;
  username: string;
  password: string;
  country: string;
  phone: string;
  referralCode?: string;
}

export interface loginPayload {
  identifier: string;
  password: string;
}

export interface forgottenPasswordPayload {
  email: string;
}

export interface resetPasswordPayload {
  token: string;
  password: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ForgotPasswordResponse {
  message: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
  confirmPassword: string;
}

export interface ResetPasswordResponse {
  message: string;
}
