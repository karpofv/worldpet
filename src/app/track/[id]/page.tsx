'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dog, Heart, Star, User, MapPin, Clock, ArrowLeft, Phone, MessageCircle } from 'lucide-react';
import Link from 'next/link';

interface ServiceRequest {
    id: string;
    serviceType: string;
    petInfo: string;
    address: string;
    status: string;
    price: number;
    duration: number;
    notes?: string;
    createdAt: string;
    user?: {
        name: string;
        email: string;
        phone?: string;
    };
    provider?: {
        name: string;
        email: string;
        phone?: string;
    };
}

export default function TrackPage() {
    const params = useParams();
    const requestId = params.id as string;

    const [request, setRequest] = useState<ServiceRequest | null>(null);
    const [loading, setLoading] = useState(true);
    const [location, setLocation] = useState({ lat: 0, lng: 0 });

    useEffect(() => {
        fetchRequest();

        // Simulate real-time location updates
        const interval = setInterval(() => {
            if (request?.status === 'IN_PROGRESS') {
                // Simulate movement
                setLocation(prev => ({
                    lat: prev.lat + (Math.random() - 0.5) * 0.001,
                    lng: prev.lng + (Math.random() - 0.5) * 0.001
                }));
            }
        }, 3000);

        return () => clearInterval(interval);
    }, [requestId, request?.status]);

    const fetchRequest = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/services/requests/${requestId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setRequest(data);
                // Set initial location (simulated)
                setLocation({ lat: 19.4326, lng: -99.1332 }); // Mexico City
            }
        } catch (error) {
            console.error('Error fetching request:', error);
        } finally {
            setLoading(false);
        }
    };

    const getServiceIcon = (serviceType: string) => {
        switch (serviceType) {
            case 'WALK': return Dog;
            case 'CARE': return Heart;
            case 'GROOMING': return Star;
            case 'TRAINING': return User;
            default: return Dog;
        }
    };

    const getServiceName = (serviceType: string) => {
        switch (serviceType) {
            case 'WALK': return 'Paseo de Mascotas';
            case 'CARE': return 'Cuidado en Casa';
            case 'GROOMING': return 'Estética Mascotas';
            case 'TRAINING': return 'Entrenamiento';
            default: return 'Servicio';
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PENDING': return 'bg-yellow-100 text-yellow-800';
            case 'ACCEPTED': return 'bg-blue-100 text-blue-800';
            case 'IN_PROGRESS': return 'bg-purple-100 text-purple-800';
            case 'COMPLETED': return 'bg-green-100 text-green-800';
            case 'CANCELLED': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusName = (status: string) => {
        switch (status) {
            case 'PENDING': return 'Buscando Cuidador';
            case 'ACCEPTED': return 'Cuidador Asignado';
            case 'IN_PROGRESS': return 'Servicio en Progreso';
            case 'COMPLETED': return 'Servicio Completado';
            case 'CANCELLED': return 'Servicio Cancelado';
            default: return status;
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-4">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Cargando seguimiento...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (!request) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Solicitud no encontrada</h1>
                    <Link href="/dashboard">
                        <Button>Volver al Dashboard</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const IconComponent = getServiceIcon(request.serviceType);

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <Link href="/dashboard" className="inline-block mb-4">
                        <Badge className="bg-green-100 text-green-700">
                            ← Volver al Dashboard
                        </Badge>
                    </Link>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Seguimiento de Servicio
                    </h1>
                </div>

                {/* Status Card */}
                <Card className="mb-6">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                    <IconComponent className="w-6 h-6 text-green-600" />
                                </div>
                                <div>
                                    <CardTitle>{getServiceName(request.serviceType)}</CardTitle>
                                    <CardDescription>Solicitud #{request.id.slice(-8)}</CardDescription>
                                </div>
                            </div>
                            <Badge className={getStatusColor(request.status)}>
                                {getStatusName(request.status)}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <h3 className="font-medium text-gray-900 mb-2">Información de la Mascota</h3>
                                <p className="text-gray-600">{request.petInfo}</p>

                                <h3 className="font-medium text-gray-900 mb-2 mt-4">Dirección</h3>
                                <div className="flex items-center text-gray-600">
                                    <MapPin className="w-4 h-4 mr-2" />
                                    {request.address}
                                </div>

                                {request.notes && (
                                    <>
                                        <h3 className="font-medium text-gray-900 mb-2 mt-4">Notas</h3>
                                        <p className="text-gray-600">{request.notes}</p>
                                    </>
                                )}
                            </div>

                            <div>
                                <h3 className="font-medium text-gray-900 mb-2">Detalles del Servicio</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Precio:</span>
                                        <span className="font-medium">${request.price}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Duración:</span>
                                        <span className="font-medium">{request.duration} minutos</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Fecha:</span>
                                        <span className="font-medium">
                      {new Date(request.createdAt).toLocaleDateString()}
                    </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Provider Info */}
                {request.provider && (
                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Cuidador Asignado</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="font-medium text-gray-900">{request.provider.name}</h3>
                                    <p className="text-gray-600">{request.provider.email}</p>
                                    {request.provider.phone && (
                                        <p className="text-gray-600">{request.provider.phone}</p>
                                    )}
                                </div>
                                <div className="flex space-x-2">
                                    <Button size="sm" variant="outline">
                                        <Phone className="w-4 h-4 mr-2" />
                                        Llamar
                                    </Button>
                                    <Button size="sm" variant="outline">
                                        <MessageCircle className="w-4 h-4 mr-2" />
                                        Mensaje
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Live Tracking */}
                {request.status === 'IN_PROGRESS' && (
                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Ubicación en Tiempo Real</CardTitle>
                            <CardDescription>
                                Seguimiento activo del servicio
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="animate-pulse">
                                        <div className="w-4 h-4 bg-green-500 rounded-full mx-auto mb-2"></div>
                                    </div>
                                    <p className="text-gray-600">Mapa de seguimiento en tiempo real</p>
                                    <p className="text-sm text-gray-500">
                                        Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}
                                    </p>
                                </div>
                            </div>
                            <div className="mt-4 flex items-center justify-center">
                                <div className="animate-pulse flex items-center text-green-600">
                                    <div className="w-2 h-2 bg-green-600 rounded-full mr-2"></div>
                                    <span className="text-sm">Seguimiento activo</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Actions */}
                <div className="flex justify-center space-x-4">
                    {request.status === 'PENDING' && (
                        <Button variant="outline" onClick={() => window.location.reload()}>
                            Actualizar Estado
                        </Button>
                    )}
                    {request.status === 'COMPLETED' && (
                        <Button className="bg-green-500 hover:bg-green-600">
                            Calificar Servicio
                        </Button>
                    )}
                    <Link href="/request">
                        <Button variant="outline">
                            Solicitar Otro Servicio
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}