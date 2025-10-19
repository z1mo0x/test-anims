"use client"

import { Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/modal";
import { ReactNode } from "react";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    size?: "xs" | "sm" | "md" | "lg" | "xl";
}

const CustomModal = ({ title, children, isOpen, onClose, size = 'xs' }: ModalProps) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose} size={size}>
            <ModalContent>
                <ModalHeader>
                    <h3>{title}</h3>
                </ModalHeader>
                <ModalBody>
                    {children}
                </ModalBody>
            </ModalContent>
        </Modal>
    );
}

export default CustomModal;