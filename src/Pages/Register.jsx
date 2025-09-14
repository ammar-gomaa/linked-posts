import { Button, Input, Select, SelectItem } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { sendRegisterDate } from "../Services/AuthServices";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { schema } from "../Schema/RegisterSchema";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    resolver: zodResolver(schema),
    mode: "onblur",
    reValidateMode: "onBlur",
  });

  async function signUp(userData) {
    setLoading(true);
    const response = await sendRegisterDate(userData);

    if (response.message) {
      navigate("/login");
    } else {
      setApiError(response.error);
    }

    setLoading(false);
    console.log(response);
  }

  return (
    <>
      <div className="bg-white rounded-2xl shadow-2xl py-10 px-6 min-w-md">
        <h1 className="text-2xl mb-4 text-center"> Register Now</h1>

        <form onSubmit={handleSubmit(signUp)} className="flex flex-col gap-6">
          <Input
            {...register("name")}
            errorMessage={errors.name?.message}
            isInvalid={Boolean(errors.name)}
            variant="bordered"
            label="Name"
            type="text"
          />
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
          <Input
            {...register("rePassword")}
            errorMessage={errors.rePassword?.message}
            isInvalid={Boolean(errors.rePassword)}
            variant="bordered"
            label="rePassword"
            type="password"
          />

          <div className="flex gap-3">
            <Input
              {...register("dateOfBirth")}
              errorMessage={errors.dateOfBirth?.message}
              isInvalid={Boolean(errors.dateOfBirth)}
              variant="bordered"
              label="DateOfBirth"
              type="date"
            />
            <Select
              {...register("gender")}
              errorMessage={errors.gender?.message}
              isInvalid={Boolean(errors.gender)}
              variant="bordered"
              label="Select your gender"
            >
              <SelectItem key={"male"}>{"Male"}</SelectItem>
              <SelectItem key={"female"}>{"Female"}</SelectItem>
            </Select>
          </div>
          <Button isLoading={loading} type="submit">
            Register
          </Button>
          <div>
            If you have account please{" "}
            <Link to={"/login"} className="text-blue-600">
              Sign In
            </Link>
          </div>
          {apiError && <span className="text-center text-red-500">{apiError}</span>}
        </form>
      </div>
    </>
  );
}
