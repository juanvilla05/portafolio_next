
import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import { contacto } from "@/models/mensajescontacto";
import { appendToGoogleSheet } from "@/lib/googlesheets";

export async function POST(request: Request) {
    try {
        await dbConnect();
        const { fullName, email, message } = await request.json();

        if (!fullName || !email  ||  !message) {
            return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 });
        }

        const newMessage = await contacto.create({
            fullName,
            email,
            message,
            createdAt: new Date(),
        });

        await appendToGoogleSheet({
            fullName,
            email,
            message,
            createdAt: new Date().toISOString(),
        });

        return NextResponse.json({ success: true, data: newMessage }, { status: 201 });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        console.error("Error al guardar:", error);
        return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
    }
}