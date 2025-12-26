import { PlayCircle, Clock, CheckCircle, CircleSlash } from 'lucide-react';

export const statusConfig = {
    'Abierto': { color: 'bg-blue-100 text-blue-800 border-blue-200', icon: PlayCircle },
    'Pendiente': { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Clock },
    'Activo': { color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle },
    'Cerrado': { color: 'bg-gray-100 text-gray-800 border-gray-200', icon: CircleSlash },
};
