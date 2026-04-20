import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "../../../lib/prisma";
import jwt from "jsonwebtoken";

export async function POST(request: Request) {
    try {
        const { email, password } = await request.json();
        if (!email || !password) {
            return NextResponse.json({ message: "Please provide both email and password." }, { status: 400 });
        }
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return NextResponse.json({ message: "No account found with this email." }, { status: 401 });
        }
        const isCorrectPassword = await bcrypt.compare(password, user.Password);

        if (!isCorrectPassword) {
            return NextResponse.json({ message: "Incorrect password. Please try again." }, { status: 401 });
        }
        const token = jwt.sign(
            { id: user.id, email: user.email, name: user.name, branch: user.branch },
            process.env.JWT_SECRET!,
            { expiresIn: "7d" }
        );
        return NextResponse.json({ message: "Login successful", token: token });
    } catch (error) {
        console.error("Login Error:", error);
        return NextResponse.json({ message: "Internal Server Error. Please try again." }, { status: 500 });
    }
}