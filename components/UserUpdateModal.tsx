"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import UserUpdateForm from "./UserUpdateForm";

interface Props {
    open: boolean;
    onClose: () => void;
    user: {
        _id: string;
        firstName: string;
        lastName: string;
        email: string;
        location?: string;
        status: "active" | "blocked";
    };
}

export const UserUpdateModal = ({ open, onClose, user }: Props) => {
    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-md w-full rounded-xl bg-white">
                <DialogHeader>
                    <DialogTitle className="text-xl font-semibold text-gray-800">
                        Update User Information
                    </DialogTitle>
                </DialogHeader>

                <UserUpdateForm
                    userId={user._id}
                    defaultValues={{
                        firstName: user.firstName,
                        lastName: user.lastName,
                        email: user.email,
                        location: user.location || "",
                        status: user.status || "active", // 👈 নতুন যোগ

                    }}
                    onSuccess={onClose}
                />
            </DialogContent>
        </Dialog>
    );
};
