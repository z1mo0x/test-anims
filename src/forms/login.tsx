"use client"

import sighInWithCredentials from "@/actions/signIn";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { useState } from "react";


interface Props {
    onClose: () => void;
}

const LoginForm = ({ onClose }: Props) => {

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    })

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const result = await sighInWithCredentials(formData.email, formData.password);

        console.log(result.result, result.success);

        window.location.reload();

        onClose();
    }

    return (
        <Form onSubmit={handleSubmit} className="full-w">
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
                    return null;
                }}
            />

            <Button variant="light" onPress={onClose}>
                Отмена
            </Button>
            <Button color="primary" type="submit">
                Войти
            </Button>
        </Form>
    );
}

export default LoginForm;