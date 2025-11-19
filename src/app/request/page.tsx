'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dog, Heart, Calendar, Clock, MapPin, ArrowLeft, User, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

export default function RequestService() {
    const [selectedService, setSelectedService] = useState('');
    const [petInfo, setPetInfo] = useState({
        name: '',
        type: '',
        breed: '',
        age: '',
        size: '',
        specialNeeds: ''
    });
    const [serviceDetails, setServiceDetails] = useState({
        date: '',
        time: '',
        duration: '',
        location: '',
        instructions: ''
    });
    const [contactInfo, setContactInfo] = useState({
        name: '',
        phone: '',
        email: ''
    });

    const services = [
        {
            id: 'walk',
            title: 'Paseo de Mascotas',
            description: 'Paseo profesional para tu perro',
            price: '$15-25',
            icon: Dog,
            durations: ['30 min', '60 min', '90 min']
        },
        {
            id: 'care',
            title: 'Cuidado en Casa',
            description: 'Cuidador certificado para tu mascota',
            price: '$40-80',
            icon: Heart,
            durations: ['Medio día', 'Día completo', 'Noche']
        }
    ];

    const petTypes = ['Perro', 'Gato', 'Otro'];
    const petSizes = ['Pequeño', 'Mediano', 'Grande'];
    const timeSlots = [
        '08:00 - 10:00', '10:00 - 12:00', '12:00 - 14:00',
        '14:00 - 16:00', '16:00 - 18:00', '18:00 - 20:00'
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            // Validaciones básicas
            if (!selectedService) {
                alert('Por favor selecciona un servicio');
                return;
            }

            if (!petInfo.name || !petInfo.type) {
                alert('Por favor completa la información básica de tu mascota');
                return;
            }

            if (!serviceDetails.date || !serviceDetails.location) {
                alert('Por favor completa la fecha y ubicación del servicio');
                return;
            }

            if (!contactInfo.name || !contactInfo.email || !contactInfo.phone) {
                alert('Por favor completa tu información de contacto');
                return;
            }

            // First create or get the user
            const userResponse = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: contactInfo.email,
                    name: contactInfo.name,
                    phone: contactInfo.phone,
                    role: 'CLIENT'
                }),
            });

            if (!userResponse.ok) {
                const errorData = await userResponse.json();
                throw new Error(errorData.error || 'Error al procesar usuario');
            }

            const userData = await userResponse.json();
            const userId = userData.user?.id || userData.id;

            console.log('User ID obtenido:', userId);

            if (!userId) {
                throw new Error('No se pudo obtener el ID del usuario');
            }

            // Preparar datos para enviar
            const requestData = {
                userId: userId,
                serviceType: selectedService,
                petInfo: {
                    name: petInfo.name,
                    type: petInfo.type,
                    breed: petInfo.breed,
                    age: petInfo.age,
                    size: petInfo.size,
                    specialNeeds: petInfo.specialNeeds,
                },
                serviceDetails: {
                    date: serviceDetails.date,
                    time: serviceDetails.time,
                    duration: serviceDetails.duration,
                    location: serviceDetails.location,
                    instructions: serviceDetails.instructions,
                },
                contactInfo: contactInfo,
            };

            console.log('Enviando solicitud:', requestData);

            // Then create the service request
            const serviceResponse = await fetch('/api/services/request', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestData),
            });

            if (!serviceResponse.ok) {
                const errorData = await serviceResponse.json();
                console.error('Error del servicio:', errorData);
                throw new Error(errorData.error || 'Error al crear solicitud');
            }

            const serviceData = await serviceResponse.json();

            alert('¡Solicitud creada exitosamente! Te contactaremos pronto.');
            console.log('Service created:', serviceData);

            // Reset form
            setSelectedService('');
            setPetInfo({
                name: '',
                type: '',
                breed: '',
                age: '',
                size: '',
                specialNeeds: ''
            });
            setServiceDetails({
                date: '',
                time: '',
                duration: '',
                location: '',
                instructions: ''
            });
            setContactInfo({
                name: '',
                phone: '',
                email: ''
            });

        } catch (error) {
            console.error('Submit error:', error);
            alert(error instanceof Error ? error.message : 'Error al procesar la solicitud');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
            <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-orange-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-2">
                            <Link href="/" className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                                    <Dog className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-xl font-bold text-gray-900">PetCare</span>
                            </Link>
                        </div>

                        <Link href="/">
                            <Button variant="outline" className="border-orange-200 text-orange-600 hover:bg-orange-50">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Volver al Inicio
                            </Button>
                        </Link>
                    </div>
                </div>
            </nav>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Solicitar Servicio
                    </h1>
                    <p className="text-xl text-gray-600">
                        Cuéntanos sobre tu mascota y el servicio que necesitas
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Heart className="w-5 h-5 mr-2 text-orange-500" />
                                1. Elige el Servicio
                            </CardTitle>
                            <CardDescription>
                                Selecciona el tipo de servicio que necesitas para tu mascota
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid md:grid-cols-2 gap-4">
                                {services.map((service) => {
                                    const IconComponent = service.icon;
                                    return (
                                        <Card
                                            key={service.id}
                                            className={`cursor-pointer transition-all duration-300 hover:shadow-md ${
                                                selectedService === service.id
                                                    ? 'ring-2 ring-orange-500 bg-orange-50'
                                                    : 'hover:border-orange-200'
                                            }`}
                                            onClick={() => setSelectedService(service.id)}
                                        >
                                            <CardContent className="p-4">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                                                        <IconComponent className="w-5 h-5 text-orange-600" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <h3 className="font-semibold">{service.title}</h3>
                                                        <p className="text-sm text-gray-600">{service.description}</p>
                                                        <p className="text-sm font-medium text-orange-600 mt-1">{service.price}</p>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Dog className="w-5 h-5 mr-2 text-orange-500" />
                                2. Información de tu Mascota
                            </CardTitle>
                            <CardDescription>
                                Cuéntanos más sobre tu mascota para proporcionar el mejor cuidado
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="petName">Nombre de la mascota</Label>
                                    <Input
                                        id="petName"
                                        value={petInfo.name}
                                        onChange={(e) => setPetInfo({...petInfo, name: e.target.value})}
                                        placeholder="Ej: Max"
                                        required
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="petType">Tipo de mascota</Label>
                                    <Select value={petInfo.type} onValueChange={(value) => setPetInfo({...petInfo, type: value})}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona el tipo" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {petTypes.map((type) => (
                                                <SelectItem key={type} value={type}>{type}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-3 gap-4">
                                <div>
                                    <Label htmlFor="breed">Raza</Label>
                                    <Input
                                        id="breed"
                                        value={petInfo.breed}
                                        onChange={(e) => setPetInfo({...petInfo, breed: e.target.value})}
                                        placeholder="Ej: Golden Retriever"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="age">Edad</Label>
                                    <Input
                                        id="age"
                                        value={petInfo.age}
                                        onChange={(e) => setPetInfo({...petInfo, age: e.target.value})}
                                        placeholder="Ej: 3 años"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="size">Tamaño</Label>
                                    <Select value={petInfo.size} onValueChange={(value) => setPetInfo({...petInfo, size: value})}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona el tamaño" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {petSizes.map((size) => (
                                                <SelectItem key={size} value={size}>{size}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="specialNeeds">Necesidades especiales (opcional)</Label>
                                <Textarea
                                    id="specialNeeds"
                                    value={petInfo.specialNeeds}
                                    onChange={(e) => setPetInfo({...petInfo, specialNeeds: e.target.value})}
                                    placeholder="Menciona alguna necesidad especial, alergias, medicamentos, etc."
                                    rows={3}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Calendar className="w-5 h-5 mr-2 text-orange-500" />
                                3. Detalles del Servicio
                            </CardTitle>
                            <CardDescription>
                                ¿Cuándo y dónde necesitas el servicio?
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="date">Fecha</Label>
                                    <Input
                                        id="date"
                                        type="date"
                                        value={serviceDetails.date}
                                        onChange={(e) => setServiceDetails({...serviceDetails, date: e.target.value})}
                                        required
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="time">Hora preferida</Label>
                                    <Select value={serviceDetails.time} onValueChange={(value) => setServiceDetails({...serviceDetails, time: value})}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona una hora" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {timeSlots.map((slot) => (
                                                <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="duration">Duración</Label>
                                <Select value={serviceDetails.duration} onValueChange={(value) => setServiceDetails({...serviceDetails, duration: value})}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecciona la duración" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {selectedService && services.find(s => s.id === selectedService)?.durations.map((duration) => (
                                            <SelectItem key={duration} value={duration}>{duration}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label htmlFor="location">Dirección del servicio</Label>
                                <Input
                                    id="location"
                                    value={serviceDetails.location}
                                    onChange={(e) => setServiceDetails({...serviceDetails, location: e.target.value})}
                                    placeholder="Calle, número, ciudad"
                                    required
                                />
                            </div>

                            <div>
                                <Label htmlFor="instructions">Instrucciones adicionales</Label>
                                <Textarea
                                    id="instructions"
                                    value={serviceDetails.instructions}
                                    onChange={(e) => setServiceDetails({...serviceDetails, instructions: e.target.value})}
                                    placeholder="Información adicional que el cuidador debería conocer"
                                    rows={3}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <User className="w-5 h-5 mr-2 text-orange-500" />
                                4. Tu Información de Contacto
                            </CardTitle>
                            <CardDescription>
                                ¿Cómo podemos comunicarnos contigo?
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid md:grid-cols-3 gap-4">
                                <div>
                                    <Label htmlFor="contactName">Tu nombre</Label>
                                    <Input
                                        id="contactName"
                                        value={contactInfo.name}
                                        onChange={(e) => setContactInfo({...contactInfo, name: e.target.value})}
                                        placeholder="Tu nombre completo"
                                        required
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="phone">Teléfono</Label>
                                    <Input
                                        id="phone"
                                        type="tel"
                                        value={contactInfo.phone}
                                        onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
                                        placeholder="+34 600 000 000"
                                        required
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={contactInfo.email}
                                        onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})}
                                        placeholder="tu@email.com"
                                        required
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-center">
                        <Button
                            type="submit"
                            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg"
                            disabled={!selectedService || !petInfo.name || !petInfo.type || !serviceDetails.date || !serviceDetails.location || !contactInfo.name || !contactInfo.email || !contactInfo.phone}
                        >
                            Enviar Solicitud
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}