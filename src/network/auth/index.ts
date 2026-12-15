import api from "../../api/axios";
import routes from "../routes";
import type{ loginPayload, signupPayload, ForgotPasswordPayload, ForgotPasswordResponse, ResetPasswordPayload, ResetPasswordResponse } from "./types";

export const signup = async (payload: signupPayload) => {
    const response = await api.post(
        routes.auth.signup, payload
    );

    return response?.data;
}

export const login = async (payload: loginPayload) => {
    const response = await api.post(
        routes.auth.login, payload
    );

    return response?.data;
}

export const logout = async () => {
    const reponse = await api.post(
        routes.auth.logout
    );

    return reponse?.data;
}

// Request password reset email
export const forgotPassword = async (
  payload: ForgotPasswordPayload
): Promise<ForgotPasswordResponse> => {
  const response = await api.post(
    routes.auth.forgotPassword,
    payload
  );

  return response.data;
};

// Reset account password
export const resetPassword = async (
  payload: ResetPasswordPayload
): Promise<ResetPasswordResponse> => {
  const { token, ...data } = payload;

  const response = await api.post(
    routes.auth.resetPassword(token),
    data
  );

  return response.data;
};