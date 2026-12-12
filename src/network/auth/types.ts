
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
