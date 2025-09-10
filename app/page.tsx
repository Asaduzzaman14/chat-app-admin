"use client";

import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { TextField } from "@/components/form/fields/TextField";
import { GenericForm, GenericFormRef } from "@/components/form/GenericForm";
import {
  showErrorModal,
  showSuccessModal,
} from "@/components/shared/toast/ToastSuccess";
import { Loding } from "@/components/ui/loding";
import { useMutation } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { useRef } from "react";
import { z } from "zod";
import { loginSchema } from "./schema/loginAndRegister/loginSchema";
import axiosInstance from "./utils/fetch/axiosConfig/axiosConfig";

type FormType = z.infer<typeof loginSchema>;

const initialValues: FormType = {
  email: "",
  password: "",
};
export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const formRef = useRef<GenericFormRef<FormType>>(null);

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: FormType | React.FormEvent<HTMLFormElement>) => {
      const response = await axiosInstance.post("/auth/admin-login", data);
      return response;
    },

    onSuccess: (data: any) => {
      Cookies.set("accountM", data.data?.data?.accessToken, { expires: 3 });
      window.location.href = "/admin";
      showSuccessModal("Success", data?.data.message);
      formRef.current?.reset();
    },
    onError(err: any) {
      showErrorModal("!Opps", err.message);
    },
  });

  const handleSubmit = (data: FormType | React.FormEvent<HTMLFormElement>) => {
    mutate(data);
  };
  const [showPass, setShowPass] = useState<boolean>(false);
  const handlePass = () => {
    setShowPass(!showPass);
  };

  return (
    <div className="min-h-screen flex place-content-center place-items-center bg-gradient-to-b from-blue-600 to-blue-300 text-white">
      {/* Content */}
      <div className="px-6 pb-8">
        <Link href={"/admin"}>
          <h2 className="text-3xl font-bold p-4 text-center">LOGO</h2>
        </Link>
        <div className="mb-8">
          {/* <h1 className="text-2xl font-bold mb-4">Welcome to "AC MARKET"</h1> */}
          <p className="text-white/90 text-sm leading-relaxed">
            Create your account to meet with some of the best sellers out there
            who are ready to help buy or sell your desired account.
          </p>
        </div>

        <GenericForm
          schema={loginSchema}
          initialValues={initialValues}
          onSubmit={handleSubmit}
          ref={formRef}
        >
          {/* Form */}
          <div className="space-y-4 mb-6">
            <TextField
              name="email"
              label="Email"
              type="email"
              placeholder="Enter your email"
              inputClass="bg-white text-gray-900 placeholder:text-gray-500 border-0 rounded-lg h-12 pr-12
"
            />
            <div className="relative">
              <TextField
                label="Password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your email"
                inputClass="bg-white text-gray-900 placeholder:text-gray-500 border-0 rounded-lg h-12 pr-12"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2/3 transform -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Create Account Button */}
          {isPending ? (
            <Loding />
          ) : (
            <Button className="w-full bg-blue-700 hover:bg-blue-800 text-white rounded-full h-12 text-base font-medium mb-6">
              Login
            </Button>
          )}
        </GenericForm>

        {/* Social Login */}
      </div>
    </div>
  );
}
