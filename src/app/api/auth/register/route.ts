import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
    try {
        const { email, name, phone, role = 'CLIENT' } = await request.json();

        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 });
        }

        // Check if user already exists
        let user = await db.user.findUnique({
            where: { email }
        });

        if (user) {
            // User exists, return existing user
            return NextResponse.json({
                user: user,
                message: 'User already exists'
            }, { status: 200 });
        }

        // Create new user if doesn't exist
        user = await db.user.create({
            data: {
                email,
                name,
                phone,
                role
            }
        });

        return NextResponse.json({
            user: user,
            message: 'User created successfully'
        }, { status: 201 });

    } catch (error) {
        console.error('Registration error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}