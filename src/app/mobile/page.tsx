'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Wifi, Smartphone, Globe, Download, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function MobilePage() {
    const [step, setStep] = useState(1);
    const [userIP, setUserIP] = useState('192.168.1.10');

    const steps = [
        {
            id: 1,
            title: 'Conéctate a WiFi',
            description: 'Asegúrate de que tu teléfono y computadora estén en la misma red WiFi',
            icon: Wifi,
            color: 'bg-blue-100 text-blue-600'
        },
        {
            id: 2,
            title: 'Encuentra tu IP',
            description: 'Busca la dirección IP de tu computadora',
            icon: Globe,
            color: 'bg-green-100 text-green-600'
        },
        {
            id: 3,
            title: 'Abre en tu teléfono',
            description: 'Usa la dirección IP en el navegador de tu teléfono',
            icon: Smartphone,
            color: 'bg-purple-100 text-purple-600'
        },
        {
            id: 4,
            title: 'Instala la app',
            description: 'Añade Worlds Pets a la pantalla de inicio de tu teléfono',
            icon: Download,
            color: 'bg-orange-100 text-orange-600'
        }
    ];

    const nextStep = () => {
        if (step < steps.length) setStep(step + 1);
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const currentStep = steps.find(s => s.id === step);
    const IconComponent = currentStep?.icon || Globe;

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
                    <Badge className="mb-4 bg-blue-100 text-blue-700">
                        📱 Guía Móvil
                    </Badge>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">
                        Usa Worlds Pets en tu Teléfono
                    </h1>
                    <p className="text-gray-600">
                        Sigue estos pasos para instalar la aplicación
                    </p>
                </div>

                {/* Progress */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Paso {step} de {steps.length}</span>
                        <span className="text-sm font-medium text-green-600">
              {Math.round((step / steps.length) * 100)}%
            </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                            className="bg-green-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${(step / steps.length) * 100}%` }}
                        />
                    </div>
                </div>

                {/* Current Step Card */}
                <Card className="mb-6">
                    <CardHeader>
                        <div className="flex items-center space-x-3">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${currentStep?.color}`}>
                                <IconComponent className="w-6 h-6" />
                            </div>
                            <div>
                                <CardTitle className="text-lg">{currentStep?.title}</CardTitle>
                                <CardDescription>{currentStep?.description}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {step === 1 && (
                            <div className="space-y-4">
                                <div className="bg-blue-50 p-4 rounded-lg">
                                    <div className="flex items-start space-x-2">
                                        <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-medium text-blue-900">Verifica:</p>
                                            <ul className="text-sm text-blue-700 mt-1 space-y-1">
                                                <li>• Ambos dispositivos conectados al mismo WiFi</li>
                                                <li>• El servidor está corriendo en tu computadora</li>
                                                <li>• No hay firewall bloqueando el puerto 3001</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-4">
                                <div className="bg-green-50 p-4 rounded-lg">
                                    <p className="text-sm font-medium text-green-900 mb-2">Cómo encontrar tu IP:</p>
                                    <div className="space-y-2">
                                        <div className="bg-white p-3 rounded border border-green-200">
                                            <p className="text-xs font-medium text-gray-600 mb-1">Windows:</p>
                                            <code className="text-sm text-gray-800">ipconfig</code>
                                        </div>
                                        <div className="bg-white p-3 rounded border border-green-200">
                                            <p className="text-xs font-medium text-gray-600 mb-1">Mac:</p>
                                            <code className="text-sm text-gray-800">ifconfig</code>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-green-50 p-3 rounded-lg">
                                    <p className="text-sm text-green-800">
                                        <strong>Ejemplo:</strong> Tu IP podría ser algo como <code>192.168.1.10</code>
                                    </p>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-4">
                                <div className="bg-purple-50 p-4 rounded-lg">
                                    <p className="text-sm font-medium text-purple-900 mb-3">En tu teléfono:</p>
                                    <ol className="text-sm text-purple-700 space-y-2">
                                        <li>1. Abre tu navegador web (Chrome, Safari)</li>
                                        <li>2. Escribe la dirección en la barra de direcciones</li>
                                        <li>3. Presiona Enter</li>
                                    </ol>
                                </div>
                                <div className="bg-gray-100 p-4 rounded-lg text-center">
                                    <p className="text-xs text-gray-600 mb-2">Dirección para escribir:</p>
                                    <code className="text-lg font-mono text-gray-900">
                                        http://{userIP}:3001
                                    </code>
                                </div>
                                <div className="flex items-center space-x-2 text-amber-600">
                                    <AlertCircle className="w-4 h-4" />
                                    <p className="text-xs">Reemplaza {userIP} con tu IP real</p>
                                </div>
                            </div>
                        )}

                        {step === 4 && (
                            <div className="space-y-4">
                                <div className="bg-orange-50 p-4 rounded-lg">
                                    <p className="text-sm font-medium text-orange-900 mb-3">Para instalar:</p>

                                    <div className="space-y-3">
                                        <div className="bg-white p-3 rounded border border-orange-200">
                                            <p className="text-sm font-medium text-gray-800 mb-1">🤖 Android (Chrome):</p>
                                            <ul className="text-xs text-gray-600 space-y-1">
                                                <li>• Busca el ícono ⬇️ "Descargar" en la barra de direcciones</li>
                                                <li>• Toca el ícono y selecciona "Instalar aplicación"</li>
                                                <li>• Confirma haciendo clic en "Instalar"</li>
                                            </ul>
                                        </div>

                                        <div className="bg-white p-3 rounded border border-orange-200">
                                            <p className="text-sm font-medium text-gray-800 mb-1">🍎 iPhone (Safari):</p>
                                            <ul className="text-xs text-gray-600 space-y-1">
                                                <li>• Toca el ícono 📤 "Compartir" abajo</li>
                                                <li>• Desliza y selecciona "Añadir a pantalla de inicio"</li>
                                                <li>• Toca "Añadir" para confirmar</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-green-50 p-3 rounded-lg">
                                    <div className="flex items-center space-x-2">
                                        <CheckCircle className="w-4 h-4 text-green-600" />
                                        <p className="text-sm text-green-800">
                                            ¡Listo! Ahora tendrás Worlds Pets en tu pantalla de inicio
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Navigation */}
                <div className="flex items-center justify-between">
                    <Button
                        variant="outline"
                        onClick={prevStep}
                        disabled={step === 1}
                        className="flex items-center space-x-2"
                    >
                        <span>Anterior</span>
                    </Button>

                    <div className="flex space-x-2">
                        {steps.map((s) => (
                            <div
                                key={s.id}
                                className={`w-2 h-2 rounded-full ${
                                    s.id <= step ? 'bg-green-500' : 'bg-gray-300'
                                }`}
                            />
                        ))}
                    </div>

                    <Button
                        onClick={nextStep}
                        disabled={step === steps.length}
                        className="flex items-center space-x-2 bg-green-500 hover:bg-green-600"
                    >
                        <span>{step === steps.length ? 'Completado' : 'Siguiente'}</span>
                        {step < steps.length && <ChevronRight className="w-4 h-4" />}
                    </Button>
                </div>

                {/* Quick Help */}
                <Card className="mt-6 bg-gray-50">
                    <CardContent className="p-4">
                        <h3 className="font-medium text-gray-900 mb-2">¿Necesitas ayuda?</h3>
                        <p className="text-sm text-gray-600 mb-3">
                            Si tienes problemas, revisa estos puntos comunes:
                        </p>
                        <ul className="text-xs text-gray-600 space-y-1">
                            <li>• Verifica que ambos dispositivos estén en la misma red</li>
                            <li>• Asegúrate que el servidor esté corriendo (npm run dev)</li>
                            <li>• Reinicia el navegador de tu teléfono</li>
                            <li>• Limpia la caché del navegador</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}