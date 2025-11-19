'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dog, Heart, MapPin, Clock, Star, User, Wifi, Globe, Smartphone, Download } from 'lucide-react';

export default function Home() {
    const services = [
        {
            id: 'walk',
            title: 'Paseo de Mascotas',
            description: 'Paseadores profesionales para tu perro',
            price: '$15-25 por paseo',
            duration: '30-60 min',
            icon: Dog,
            features: ['Paseos individuales', 'Grupo pequeño', 'Flexibilidad de horario']
        },
        {
            id: 'care',
            title: 'Cuidado en Casa',
            description: 'Cuidadores certificados para tu mascota',
            price: '$40-80 por día',
            duration: 'Todo el día',
            icon: Heart,
            features: ['Cuidado personalizado', 'Alimentación', 'Juego y atención']
        },
        {
            id: 'grooming',
            title: 'Estética Mascotas',
            description: 'Servicios de belleza y grooming',
            price: '$30-60 por sesión',
            duration: '1-2 horas',
            icon: Star,
            features: ['Baño y corte', 'Limpieza dental', 'Tratamiento de pelo']
        },
        {
            id: 'training',
            title: 'Entrenamiento',
            description: 'Educación y adiestramiento',
            price: '$50-100 por clase',
            duration: '45-90 min',
            icon: User,
            features: ['Obediencia básica', 'Comportamiento', 'Trucos avanzados']
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-green-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                                <Globe className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-gray-900">Worlds Pets</span>
                        </div>

                        <div className="hidden md:flex items-center space-x-8">
                            <Link href="/caregiver">
                                <Button variant="ghost" className="text-gray-700 hover:text-green-600">
                                    Panel Cuidador
                                </Button>
                            </Link>
                            <Link href="/register">
                                <Button variant="outline" className="border-green-200 text-green-600 hover:bg-green-50">
                                    <User className="w-4 h-4 mr-2" />
                                    Registrarse
                                </Button>
                            </Link>
                            <Link href="/request">
                                <Button className="bg-green-500 hover:bg-green-600">
                                    Solicitar Servicio
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <Badge className="mb-4 bg-green-100 text-green-700 hover:bg-green-200">
                        🌍 Worlds Pets - Cuidado Global para tu Mascota
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                        El Cuidado de tu Mascota
                        <span className="text-green-500"> a un Clic</span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                        Conectamos dueños de mascotas con cuidadores y paseadores profesionales en todo el mundo.
                        Seguro, confiable y disponible cuando lo necesites.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/request">
                            <Button size="lg" className="bg-green-500 hover:bg-green-600 text-lg px-8 py-3">
                                <Dog className="w-5 h-5 mr-2" />
                                Solicitar Servicio Ahora
                            </Button>
                        </Link>
                        <Link href="/register">
                            <Button size="lg" variant="outline" className="border-green-200 text-green-600 hover:bg-green-50 text-lg px-8 py-3">
                                <Heart className="w-5 h-5 mr-2" />
                                Quiero ser Cuidador
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Nuestros Servicios Mundiales
                        </h2>
                        <p className="text-xl text-gray-600">
                            Elige el servicio perfecto para las necesidades de tu mascota
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {services.map((service) => {
                            const IconComponent = service.icon;
                            return (
                                <Card key={service.id} className="hover:shadow-xl transition-shadow duration-300">
                                    <CardHeader>
                                        <div className="flex items-center space-x-3">
                                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                                <IconComponent className="w-6 h-6 text-green-600" />
                                            </div>
                                            <div>
                                                <CardTitle className="text-lg">{service.title}</CardTitle>
                                                <CardDescription>{service.description}</CardDescription>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xl font-bold text-green-600">{service.price}</span>
                                            <div className="flex items-center text-gray-600">
                                                <Clock className="w-4 h-4 mr-1" />
                                                <span className="text-sm">{service.duration}</span>
                                            </div>
                                        </div>
                                        <ul className="space-y-1">
                                            {service.features.slice(0, 2).map((feature, index) => (
                                                <li key={index} className="flex items-center text-gray-700 text-sm">
                                                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2" />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                        <Link href="/request">
                                            <Button className="w-full bg-green-500 hover:bg-green-600">
                                                Seleccionar
                                            </Button>
                                        </Link>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-green-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            ¿Por qué elegir Worlds Pets?
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <Card className="text-center p-6">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Star className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Cuidadores Verificados</h3>
                            <p className="text-gray-600">Todos nuestros cuidadores pasan por un riguroso proceso de verificación global</p>
                        </Card>

                        <Card className="text-center p-6">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <MapPin className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Seguimiento en Tiempo Real</h3>
                            <p className="text-gray-600">Monitorea el paseo de tu mascota en tiempo real desde cualquier parte del mundo</p>
                        </Card>

                        <Card className="text-center p-6">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Heart className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Cuidado Profesional</h3>
                            <p className="text-gray-600">Atención personalizada y profesional para tu mascota donde quiera que estés</p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Mobile Instructions */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-4xl mx-auto text-center">
                    <Badge className="mb-4 bg-blue-100 text-blue-700">
                        📱 ¿Cómo usar en tu teléfono?
                    </Badge>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Instala Worlds Pets en tu Móvil
                    </h2>
                    <p className="text-xl text-gray-600 mb-8">
                        Sigue nuestra guía paso a paso para usar la aplicación en tu teléfono
                    </p>
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                        <Card className="p-6">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Wifi className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">1. Conéctate a WiFi</h3>
                            <p className="text-gray-600 text-sm">Asegúrate que tu teléfono y computadora estén en la misma red</p>
                        </Card>

                        <Card className="p-6">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Globe className="w-6 h-6 text-green-600" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">2. Encuentra tu IP</h3>
                            <p className="text-gray-600 text-sm">Busca la dirección IP de tu computadora</p>
                        </Card>

                        <Card className="p-6">
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Smartphone className="w-6 h-6 text-purple-600" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">3. Abre en tu teléfono</h3>
                            <p className="text-gray-600 text-sm">Usa la IP en el navegador de tu teléfono</p>
                        </Card>

                        <Card className="p-6">
                            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Download className="w-6 h-6 text-orange-600" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">4. Instala la app</h3>
                            <p className="text-gray-600 text-sm">Añade Worlds Pets a tu pantalla de inicio</p>
                        </Card>
                    </div>
                    <Link href="/mobile">
                        <Button size="lg" className="bg-blue-500 hover:bg-blue-600 text-lg px-8 py-3">
                            Ver Guía Completa
                        </Button>
                    </Link>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        ¿Listo para probar Worlds Pets?
                    </h2>
                    <p className="text-xl text-gray-600 mb-8">
                        Únete a miles de dueños de mascotas felices que confían en nosotros en todo el mundo
                    </p>
                    <Link href="/request">
                        <Button size="lg" className="bg-green-500 hover:bg-green-600 text-lg px-8 py-3">
                            Comenzar Ahora
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}