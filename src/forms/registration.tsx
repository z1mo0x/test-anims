"use client"

import { registerUser } from "@/actions/register";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { useState } from "react";

interface Props {
    onClose: () => void;
}

const RegistrationForm = ({ onClose }: Props) => {

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: ""
    })

    const validateEmail = (email: string) => {
        const emailRegex: RegExp = /^[^\s]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email)
    }

    async function haldleSubmit(e: React.FormEvent) {
        e.preventDefault();
        console.log("Form submitted:", formData);

        await registerUser(formData);

        onClose();
    }

    return (
        <Form onSubmit={haldleSubmit} className="full-w">
            <Input
                aria-label="Email"
                isRequired
                name="email"
                placeholder="Введите email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                validate={(value) => {
                    if (!value) return 'Почта обязательна!';
                    if (!validateEmail(value)) return "Некорректный email";
                    return null;
                }}
            />
            <Input
                aria-label="password"
                isRequired
                name="password"
                placeholder="Введите пароль"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                validate={(value) => {
                    if (!value) return 'Пароль обязателен!';
                    if (value.length < 6) return "Пароль слишком короткий";
                    return null;
                }}
            />
            <Input
                aria-label="confirmPassword"
                isRequired
                name="confirmPassword"
                placeholder="Введите пароль"
                type="confirmPassword"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                validate={(value) => {
                    if (!value) return 'Пароль для подтверждения обязателен!';
                    if (value !== formData.confirmPassword) return "Пароли не совпадают";
                    return null;
                }}
            />

            <Button variant="light" onPress={onClose}>
                Отмена
            </Button>
            <Button color="primary" type="submit">
                Зарегистрироваться
            </Button>
        </Form>
    );
}

export default RegistrationForm;