"use client";

import axiosInstance from "@/app/utils/fetch/axiosConfig/axiosConfig";
import { TextField } from "@/components/form/fields/TextField";
import { GenericForm, GenericFormRef } from "@/components/form/GenericForm";
import {
    showErrorModal,
    showSuccessModal,
} from "@/components/shared/toast/ToastSuccess";
import { Button } from "@/components/ui/button";
import { Loding } from "@/components/ui/loding";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef } from "react";
import { z } from "zod";
import { SelectField } from "./form/fields/SelectField";

// ✅ Validation Schema (Zod)
const updateUserSchema = z.object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    email: z.string().email("Enter a valid email"),
    location: z.string().optional(),
    status: z.enum(["active", "blocked"], {
        required_error: "Status is required",
    }),
});

type FormType = z.infer<typeof updateUserSchema>;

interface Props {
    userId: string;
    defaultValues: FormType;
    onSuccess?: () => void;
}

export default function UserUpdateForm({
    userId,
    defaultValues,
    onSuccess,
}: Props) {
    const formRef = useRef<GenericFormRef<FormType>>(null);
    const queryClient = useQueryClient(); // ✅ for revalidation

    const { mutate, isPending } = useMutation({
        mutationFn: async (data: FormType | React.FormEvent<HTMLFormElement>) => {
            const response = await axiosInstance.patch(`/users/${userId}`, data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["all-users"],
            });
            showSuccessModal("Success", "User updated successfully!");
            onSuccess?.();
            formRef.current?.reset();

        },
        onError: (err: any) => {
            showErrorModal("Error", err.message || "Something went wrong!");
        },
    });

    const handleSubmit = (data: FormType | React.FormEvent<HTMLFormElement>) => { mutate(data); }

    return (
        <div className="w-full bg-white">
            <GenericForm
                schema={updateUserSchema}
                initialValues={defaultValues}
                onSubmit={handleSubmit}
                ref={formRef}
            >
                <div className="space-y-4 mt-3">
                    {/* Name */}
                    <TextField
                        name="firstName"
                        label="First Name"
                        placeholder="Enter user First Name"
                        inputClass="bg-gray-50 text-gray-900 placeholder:text-gray-400 border border-gray-200 rounded-lg h-11"
                    />

                    <TextField
                        name="lastName"
                        label="Last Name"
                        placeholder="Enter user last Name"
                        inputClass="bg-gray-50 text-gray-900 placeholder:text-gray-400 border border-gray-200 rounded-lg h-11"
                    />

                    {/* Email */}
                    <TextField
                        name="email"
                        label="Email"
                        placeholder="Enter user email"
                        type="email"
                        inputClass="bg-gray-50 text-gray-900 placeholder:text-gray-400 border border-gray-200 rounded-lg h-11"
                    />

                    {/* Location */}
                    <TextField
                        name="location"
                        label="Location"
                        placeholder="Enter location (optional)"
                        inputClass="bg-gray-50 text-gray-900 placeholder:text-gray-400 border border-gray-200 rounded-lg h-11"
                    />


                    {/* ✅ Status using SelectField */}
                    <SelectField<FormType>
                        name="status"
                        label="Status"
                        options={[
                            { value: "active", text: "Active" },
                            { value: "blocked", text: "Blocked" },
                            { value: "inactive", text: "Inactive" },
                        ]}
                        placeholder="Select status"
                        required
                    />
                </div>

                <div className="mt-6">
                    {isPending ? (
                        <Loding />
                    ) : (
                        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg h-11 text-base font-medium">
                            Update User
                        </Button>
                    )}
                </div>
            </GenericForm>
        </div>
    );
}
