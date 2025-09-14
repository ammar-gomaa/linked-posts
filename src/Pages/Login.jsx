import { zodResolver } from "@hookform/resolvers/zod";
import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { schema } from "../Schema/LoginSchema";
import { sendLoginDate } from "../Services/AuthServices";
import { Link, useNavigate } from "react-router-dom";
import { Button, Input } from "@heroui/react";
import { AuthContext } from "../Context/AuthContext";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const navigate = useNavigate();
  const { setIsLoggedIn } = useContext(AuthContext);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },

    resolver: zodResolver(schema),
  });

  async function signin(userData) {
    setLoading(true);
    const response = await sendLoginDate(userData);

    if (response.message) {
      localStorage.setItem("token", response.token);
      setIsLoggedIn(response.token);
      // navigate("/");
      navigate("/", { replace: true });
    } else {
      setApiError(response.error);
    }

    setLoading(false);
    console.log(response);
  }

  return (
    <>
      <div className="bg-white rounded-2xl shadow-2xl py-10 px-6 min-w-md">
        <h1 className="text-2xl mb-4 text-center">Login</h1>

        <form onSubmit={handleSubmit(signin)} className="flex flex-col gap-6">
          <Input
            {...register("email")}
            errorMessage={errors.email?.message}
            isInvalid={Boolean(errors.email)}
            variant="bordered"
            label="Email"
            type="email"
          />
          <Input
            {...register("password")}
            errorMessage={errors.password?.message}
            isInvalid={Boolean(errors.password)}
            variant="bordered"
            label="Password"
            type="password"
          />

          <Button isLoading={loading} type="submit">
            Sign in
          </Button>
          <div>
            If you have't account please{" "}
            <Link to={"/register"} className="text-blue-600">
              Sign Up
            </Link>
          </div>
          {apiError && (
            <span className="text-center text-red-500">{apiError}</span>
          )}
        </form>
      </div>
    </>
  );
}
