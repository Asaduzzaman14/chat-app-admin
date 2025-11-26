"use client";

import axiosInstance from "@/app/utils/fetch/axiosConfig/axiosConfig";
import { GenericForm, GenericFormRef } from "@/components/form/GenericForm";
import { TextField } from "@/components/form/fields/TextField";
import { showErrorModal, showSuccessModal } from "@/components/shared/toast/ToastSuccess";
import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { useRef } from "react";
import { z } from "zod";

export const socialSchema = z.object({
    type: z.string().min(2, "Type is required"),       // "facebook"
    url: z.string().url("Valid URL required"),          // "https://fb.com"
    icon: z.string().url("Valid image URL required"),   // image url
    isActive: z.boolean().optional(),
});

export type TSocialForm = z.infer<typeof socialSchema>;

const defaultValues: TSocialForm = {
    type: "",
    url: "",
    icon: "",
    isActive: true,
};

const AddSocial = ({ onSuccess }: { onSuccess?: () => void }) => {
    const formRef = useRef<GenericFormRef<TSocialForm>>(null);

    const { mutate, isPending } = useMutation({
        mutationFn: async (data: TSocialForm) => {
            const body = {
                key: data.type,
                img: data.icon,
                active: data.isActive,
                meta: {
                    url: data.url,
                },
                tags: ["social"],
            };

            const res = await axiosInstance.post("/asset", body);
            return res.data;
        },

        onSuccess: (data: any) => {
            showSuccessModal("Success", data?.message || "Social Created!");
            formRef.current?.reset();
            onSuccess?.();
        },

        onError: (err: any) => {
            showErrorModal("Failed!", err?.response?.data?.message || "Something went wrong");
        },
    });

    return (
        <div className="p-4 bg-white rounded-md shadow-md">
            <h3 className="text-xl font-semibold mb-4">Add Social Setting</h3>

            <GenericForm
                schema={socialSchema}
                initialValues={defaultValues}
                onSubmit={(values) => mutate(values)}
                ref={formRef}
            >
                <div className="space-y-3">
                    <TextField name="type" label="Social Type" placeholder="facebook / youtube" />
                    <TextField name="url" label="Profile URL" placeholder="https://fb.com/..." />
                    <TextField name="icon" label="Icon (Image URL)" placeholder="https://..." />

                    <Button type="submit" className="w-full">
                        {isPending ? "Adding..." : "Add Social"}
                    </Button>
                </div>
            </GenericForm>
        </div>
    );
};

export default AddSocial;
