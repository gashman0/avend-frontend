import { useNavigate } from "react-router-dom";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import type { signupPayload, loginPayload, ForgotPasswordPayload, ForgotPasswordResponse, ResetPasswordPayload, ResetPasswordResponse } from "./types";
import { signup, login, logout, forgotPassword, resetPassword } from ".";
import { AxiosError } from "axios";
import queryKeys from "../query-keys";

export const useSignup = () => {
  const navigate = useNavigate();

  return useMutation<
    unknown,
    AxiosError<{message: string}>,
    signupPayload
  >({
    mutationFn: (payload: signupPayload) => signup(payload),
    onSuccess: () => {
        console.log("Signup was successful");
        navigate('/login');
    },
    onError: () => {
        console.log("There was error");
    },
  });
};

export const useLogin = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    return useMutation<
        unknown,
        AxiosError<{message: string}>,
        loginPayload
    >({
        mutationFn: (payload: loginPayload) => login(payload),
        onSuccess: async () => {
            await queryClient.refetchQueries({
                queryKey: [queryKeys.users.getMe],
            });

            navigate('/dashboard');
        },
    });
};

export const useLogout = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation<
    unknown,
    AxiosError<{ message: string }>,
    void
  >({
    mutationFn: () => logout(),

    onSuccess: () => {
      queryClient.setQueryData(
        [queryKeys.users.getMe],
        null
      );

      navigate("/");
    },
  });
};

export const useForgotPassword = () => {
  return useMutation<
    ForgotPasswordResponse,
    AxiosError<{ message: string }>,
    ForgotPasswordPayload
  >({
    mutationFn: forgotPassword,
  });
};

export const useResetPassword = () => {
  return useMutation<
    ResetPasswordResponse,
    AxiosError<{ message: string }>,
    ResetPasswordPayload
  >({
    mutationFn: resetPassword,
  });
};