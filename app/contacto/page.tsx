"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useState } from "react";

// ✅ Definimos el esquema de validación con Yup
const schema = yup.object().shape({
    fullName: yup.string().required("El nombre completo es obligatorio"),
    email: yup
        .string()
        .email("Debe ser un correo válido")
        .required("El correo es obligatorio"),
    message: yup.string().required("El mensaje es obligatorio"),
});

export default function ContactPage() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
        "idle"
    );

    // ✅ Configuración de react-hook-form con yup
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        resolver: yupResolver(schema),
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onSubmit = async (data: any) => {
        setStatus("loading");

        try {
            const res = await fetch("/api/contacto", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (res.ok) {
                setStatus("success");
                reset();
            } else {
                setStatus("error");
            }
        } catch (err) {
            setStatus("error");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-6">
            <h1 className="text-3xl font-bold mb-6">Contáctame</h1>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md space-y-5 border border-gray-100"
            >
                {/* Nombre */}
                <div>
                    <label className="block font-medium text-gray-700 mb-1">
                        Nombre completo
                    </label>
                    <input
                        type="text"
                        {...register("fullName")}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Tu nombre"
                    />
                    {errors.fullName && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.fullName.message as string}
                        </p>
                    )}
                </div>

                {/* Email */}
                <div>
                    <label className="block font-medium text-gray-700 mb-1">
                        Correo electrónico
                    </label>
                    <input
                        type="email"
                        {...register("email")}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="tu@email.com"
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.email.message as string}
                        </p>
                    )}
                </div>

                {/* Mensaje */}
                <div>
                    <label className="block font-medium text-gray-700 mb-1">
                        Mensaje
                    </label>
                    <textarea
                        {...register("message")}
                        rows={4}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Escribe tu mensaje aquí..."
                    />
                    {errors.message && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.message.message as string}
                        </p>
                    )}
                </div>

                {/* Botón */}
                <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-70"
                >
                    {status === "loading" ? "Enviando..." : "Enviar"}
                </button>

                {/* Feedback */}
                {status === "success" && (
                    <p className="text-green-600 text-center mt-3">
                        ✅ Mensaje enviado con éxito.
                    </p>
                )}
                {status === "error" && (
                    <p className="text-red-600 text-center mt-3">
                        ❌ Error al enviar el mensaje. Inténtalo nuevamente.
                    </p>
                )}
            </form>
        </div>
    );
}