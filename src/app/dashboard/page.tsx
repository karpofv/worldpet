'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dog, Calendar, User, Phone, Mail, MapPin, Clock, ArrowLeft, RefreshCw, CheckCircle, XCircle } from 'lucide-react';
import Link from 'next/link';

interface ServiceRequest {
    id: string;
    serviceType: string;
    status: string;
    petInfo: string;
    serviceDetails: string;
    contactInfo: string;
    createdAt: string;
    user?: {
        name: string;
        email: string;
        phone: string;
    };
}

export default function CaregiverDashboard() {
    const [requests, setRequests] = useState<ServiceRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            console.log('🔍 Obteniendo solicitudes para cuidador...');
            const response = await fetch('/api/caregiver/requests');

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('📋 Datos recibidos para cuidador:', data);
            setRequests(data);
            setError(null);
        } catch (error) {
            console.error('❌ Error fetching caregiver requests:', error);
            setError('Error al cargar las solicitudes');
        } finally {
            setLoading(false);
        }
    };

    const handleAcceptRequest = async (requestId: string) => {
        try {
            const response = await fetch(`/api/caregiver/requests/${requestId}/accept`, {
                method: 'POST',
            });

            if (response.ok) {
                // Actualizar la lista de solicitudes
                setRequests(requests.filter(req => req.id !== requestId));
                alert('¡Solicitud aceptada correctamente!');
            }
        } catch (error) {
            console.error('Error accepting request:', error);
            alert('Error al aceptar la solicitud');
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PENDING': return 'bg-yellow-100 text-yellow-800';
            case 'CONFIRMED': return 'bg-green-100 text-green-800';
            case 'COMPLETED': return 'bg-blue-100 text-blue-800';
            case 'CANCELLED': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getServiceName = (serviceType: string) => {
        switch (serviceType) {
            case 'walk': return 'Paseo de Mascotas';
            case 'care': return 'Cuidado en Casa';
            default: return serviceType;
        }
    };

    const parseSafely = (jsonString: string) => {
        try {
            return JSON.parse(jsonString);
        } catch (error) {
            console.error('Error parsing JSON:', error);
            return {};
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
                    <p className="text-gray-600">Cargando solicitudes...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-red-500 mb-4">
                        <Calendar className="w-16 h-16 mx-auto mb-4" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                        Error al cargar las solicitudes
                    </h3>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <Button onClick={fetchRequests} className="bg-orange-500 hover:bg-orange-600">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Reintentar
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-2">
                            <Link href="/" className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                                    <Dog className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-xl font-bold text-gray-900">PetCare Cuidador</span>
                            </Link>
                        </div>

                        <div className="flex items-center space-x-4">
                            <Badge variant="outline" className="text-sm">
                                {requests.length} {requests.length === 1 ? 'solicitud' : 'solicitudes'} pendientes
                            </Badge>
                            <Button onClick={fetchRequests} variant="outline" size="sm">
                                <RefreshCw className="w-4 h-4 mr-2" />
                                Actualizar
                            </Button>
                            <Link href="/">
                                <Button variant="outline" className="border-gray-200 text-gray-600 hover:bg-gray-50">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Volver al Inicio
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Panel de Cuidador
                    </h1>
                    <p className="text-gray-600">
                        Solicitudes de servicio pendientes de asignación
                    </p>
                </div>

                {requests.length === 0 ? (
                    <Card>
                        <CardContent className="p-12 text-center">
                            <Dog className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">
                                No hay solicitudes pendientes
                            </h3>
                            <p className="text-gray-600 mb-4">
                                Las nuevas solicitudes de clientes aparecerán aquí
                            </p>
                            <Button onClick={fetchRequests} className="bg-green-500 hover:bg-green-600">
                                <RefreshCw className="w-4 h-4 mr-2" />
                                Actualizar
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-6">
                        {requests.map((request) => {
                            console.log('📋 Procesando solicitud para cuidador:', request.id);

                            const petInfo = parseSafely(request.petInfo);
                            const serviceDetails = parseSafely(request.serviceDetails);
                            const contactInfo = parseSafely(request.contactInfo);

                            return (
                                <Card key={request.id} className="hover:shadow-lg transition-shadow border-l-4 border-l-green-500">
                                    <CardHeader>
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <CardTitle className="flex items-center">
                                                    <Dog className="w-5 h-5 mr-2 text-green-500" />
                                                    {getServiceName(request.serviceType)}
                                                </CardTitle>
                                                <CardDescription className="flex items-center mt-1">
                                                    <Calendar className="w-4 h-4 mr-1" />
                                                    {new Date(request.createdAt).toLocaleDateString('es-ES', {
                                                        day: 'numeric',
                                                        month: 'long',
                                                        year: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </CardDescription>
                                            </div>
                                            <Badge className={getStatusColor(request.status)}>
                                                {request.status === 'PENDING' ? 'Pendiente' :
                                                    request.status === 'CONFIRMED' ? 'Confirmada' :
                                                        request.status === 'COMPLETED' ? 'Completada' : 'Cancelada'}
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid md:grid-cols-3 gap-6">
                                            {/* Información de la mascota */}
                                            <div>
                                                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                                                    <Dog className="w-4 h-4 mr-2 text-green-500" />
                                                    Información de la Mascota
                                                </h4>
                                                <div className="space-y-2 text-sm">
                                                    <div><span className="font-medium">Nombre:</span> {petInfo.name || 'No especificado'}</div>
                                                    <div><span className="font-medium">Tipo:</span> {petInfo.type || 'No especificado'}</div>
                                                    {petInfo.breed && <div><span className="font-medium">Raza:</span> {petInfo.breed}</div>}
                                                    {petInfo.age && <div><span className="font-medium">Edad:</span> {petInfo.age}</div>}
                                                    {petInfo.size && <div><span className="font-medium">Tamaño:</span> {petInfo.size}</div>}
                                                    {petInfo.specialNeeds && (
                                                        <div><span className="font-medium">Necesidades:</span> {petInfo.specialNeeds}</div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Detalles del servicio */}
                                            <div>
                                                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                                                    <Calendar className="w-4 h-4 mr-2 text-green-500" />
                                                    Detalles del Servicio
                                                </h4>
                                                <div className="space-y-2 text-sm">
                                                    <div><span className="font-medium">Fecha:</span> {serviceDetails.date || 'No especificada'}</div>
                                                    {serviceDetails.time && (
                                                        <div><span className="font-medium">Hora:</span> {serviceDetails.time}</div>
                                                    )}
                                                    {serviceDetails.duration && (
                                                        <div><span className="font-medium">Duración:</span> {serviceDetails.duration}</div>
                                                    )}
                                                    <div><span className="font-medium">Ubicación:</span> {serviceDetails.location || 'No especificada'}</div>
                                                    {serviceDetails.instructions && (
                                                        <div><span className="font-medium">Instrucciones:</span> {serviceDetails.instructions}</div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Información de contacto */}
                                            <div>
                                                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                                                    <User className="w-4 h-4 mr-2 text-green-500" />
                                                    Información de Contacto
                                                </h4>
                                                <div className="space-y-2 text-sm">
                                                    <div className="flex items-center">
                                                        <User className="w-4 h-4 mr-2 text-gray-400" />
                                                        {contactInfo.name || request.user?.name || 'No especificado'}
                                                    </div>
                                                    <div className="flex items-center">
                                                        <Mail className="w-4 h-4 mr-2 text-gray-400" />
                                                        {contactInfo.email || request.user?.email || 'No especificado'}
                                                    </div>
                                                    <div className="flex items-center">
                                                        <Phone className="w-4 h-4 mr-2 text-gray-400" />
                                                        {contactInfo.phone || request.user?.phone || 'No especificado'}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex gap-2 mt-6 pt-6 border-t">
                                            <Button
                                                size="sm"
                                                className="bg-green-500 hover:bg-green-600"
                                                onClick={() => handleAcceptRequest(request.id)}
                                            >
                                                <CheckCircle className="w-4 h-4 mr-2" />
                                                Aceptar Solicitud
                                            </Button>
                                            <Button size="sm" variant="outline">
                                                <Phone className="w-4 h-4 mr-2" />
                                                Contactar Cliente
                                            </Button>
                                            <Button size="sm" variant="destructive">
                                                <XCircle className="w-4 h-4 mr-2" />
                                                Rechazar
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}