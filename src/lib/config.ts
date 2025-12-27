import { PlayCircle, Clock, CheckCircle, CircleSlash } from 'lucide-react';

export const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
    'Abierto': { color: 'text-blue-600 bg-blue-50', icon: PlayCircle },
    'Pendiente': { color: 'text-amber-600 bg-amber-50', icon: Clock },
    'Activo': { color: 'text-green-600 bg-green-50', icon: CheckCircle },
    'Cerrado': { color: 'text-gray-600 bg-gray-50', icon: CircleSlash },
};
