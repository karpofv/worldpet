'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Phone, ArrowLeft, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        role: 'USER' as 'USER' | 'PROVIDER'
    });
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');

        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setMessage('¡Registro exitoso! Redirigiendo al login...');
                setTimeout(() => {
                    window.location.href = '/login';
                }, 2000);
            } else {
                setMessage(data.error || 'Error en el registro');
            }
        } catch (error) {
            setMessage('Error de conexión. Intenta de nuevo.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-4">
            <div className="max-w-md mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-block mb-4">
                        <Badge className="bg-green-100 text-green-700">
                            ← Volver a Worlds Pets
                        </Badge>
                    </Link>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Únete a Worlds Pets
                    </h1>
                    <p className="text-gray-600">
                        Crea tu cuenta para comenzar
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-center">Registro</CardTitle>
                        <CardDescription className="text-center">
                            Ingresa tus datos para registrarte
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Role Selection */}
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setFormData({...formData, role: 'USER'})}
                                    className={`p-4 rounded-lg border-2 transition-all ${
                                        formData.role === 'USER'
                                            ? 'border-green-500 bg-green-50'
                                            : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    <User className="w-6 h-6 mx-auto mb-2 text-gray-700" />
                                    <p className="text-sm font-medium">Soy Dueño</p>
                                    <p className="text-xs text-gray-500">Busco cuidador</p>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setFormData({...formData, role: 'PROVIDER'})}
                                    className={`p-4 rounded-lg border-2 transition-all ${
                                        formData.role === 'PROVIDER'
                                            ? 'border-green-500 bg-green-50'
                                            : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    <User className="w-6 h-6 mx-auto mb-2 text-gray-700" />
                                    <p className="text-sm font-medium">Soy Cuidador</p>
                                    <p className="text-xs text-gray-500">Ofrezco servicios</p>
                                </button>
                            </div>

                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Nombre completo
                                </label>
                                <div className="relative">
                                    <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                        placeholder="Juan Pérez"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Correo electrónico
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                        placeholder="correo@ejemplo.com"
                                    />
                                </div>
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Teléfono (opcional)
                                </label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                        placeholder="+52 123 456 7890"
                                    />
                                </div>
                            </div>

                            {/* Submit */}
                            <Button
                                type="submit"
                                className="w-full bg-green-500 hover:bg-green-600"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Registrando...' : 'Registrarse'}
                            </Button>

                            {/* Message */}
                            {message && (
                                <div className={`p-3 rounded-lg text-sm ${
                                    message.includes('exitoso')
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-red-100 text-red-700'
                                }`}>
                                    {message}
                                </div>
                            )}

                            {/* Login Link */}
                            <div className="text-center">
                                <p className="text-sm text-gray-600">
                                    ¿Ya tienes cuenta?{' '}
                                    <Link href="/login" className="text-green-600 hover:text-green-700">
                                        Inicia sesión
                                    </Link>
                                </p>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}