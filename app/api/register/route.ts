import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "../../../lib/prisma"
import { z } from "zod";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const validator = z.object({
            email: z.email({ message: "Please enter a valid email address." }),
            name: z.string().min(2, { message: "Name must be at least 2 characters long." }),
            password: z.string().min(8, { message: "Password must be at least 8 characters long." }),
            rollno: z.coerce.number({ message: "Roll Number must be a valid number." }),
            branch: z.string().min(1, { message: "Please select a department." })
        });
        const parse = validator.safeParse(body);
        if (!parse.success) {
            const fieldErrors = parse.error
            const firstErrorMsg = Object.values(fieldErrors).flat()[0];
            return NextResponse.json({ message: firstErrorMsg || "Invalid input data." }, { status: 400 });
        }
        const { email, name, password, rollno, branch } = parse.data;
        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [
                    { email: email },
                    { rollno: rollno }
                ]
            }
        });
        if (existingUser) {
            return NextResponse.json({
                message: "An account with this Email or Roll Number already exists."
            }, { status: 409 });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                email,
                name,
                Password: hashedPassword,
                rollno,
                branch
            }
        });
        return NextResponse.json({ message: "Account Created Successfully." }, { status: 201 });
    } catch (error) {
        console.error("Registration Error:", error);
        return NextResponse.json({ message: "Internal Server Error. Please try again." }, { status: 500 });
    }
}