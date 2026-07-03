import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, UtensilsCrossed, CalendarCheck, Clock, Star,
  TrendingUp, Cloud, Wind, Thermometer, RefreshCw, ExternalLink,
  CheckCircle, XCircle, AlertCircle, Search, Filter, ChevronDown,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { dashboardService } from '../services/dashboard';
import { DashboardStats, WeatherData } from '../types/dashboard';
import { apiRequest } from '../lib/api';
import { Reservation, StatutReservation } from '../types/reservation';

const weatherIcons: Record<number, string> = {
  0: '☀️', 1: '🌤️', 2: '⛅', 3: '☁️',
  45: '🌫️', 48: '🌫️',
  51: '🌦️', 53: '🌧️', 55: '🌧️',
  61: '🌧️', 63: '🌧️', 65: '🌧️',
  80: '🌦️', 81: '🌧️', 82: '⛈️',
  95: '⛈️', 96: '⛈️', 99: '⛈️',
};

const statutConfig: Record<StatutReservation, { label: string; couleur: string; icon: React.ReactNode }> = {
  en_attente: {
    label: 'En attente',
    couleur: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: <AlertCircle className="w-3.5 h-3.5" />,
  },
  confirmee: {
    label: 'Confirmée',
    couleur: 'bg-green-50 text-green-700 border-green-200',
    icon: <CheckCircle className="w-3.5 h-3.5" />,
  },
  annulee: {
    label: 'Annulée',
    couleur: 'bg-red-50 text-red-500 border-red-200',
    icon: <XCircle className="w-3.5 h-3.5" />,
  },
};

const Dashboard = () => {
  const { isAdmin, user } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [recherche, setRecherche] = useState('');
  const [filtreStatut, setFiltreStatut] = useState<StatutReservation | 'toutes'>('toutes');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const backendUrl = import.meta.env.VITE_API_BASE_URL?.replace('/api/v1', '') ?? 'http://localhost:3000';

  useEffect(() => {
    if (!isAdmin) {
      navigate('/');
      return;
    }
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin]);

  const loadAll = async () => {
    setLoading(true);
    setError('');
    try {
      const [s, w, r] = await Promise.allSettled([
        dashboardService.getStats(),
        dashboardService.getWeather(),
        apiRequest<Reservation[]>('/reservations'),
      ]);
      if (s.status === 'fulfilled') setStats(s.value);
      if (w.status === 'fulfilled') setWeather(w.value);
      if (r.status === 'fulfilled') setReservations(r.value);
      if (s.status === 'rejected') setError('Impossible de charger les statistiques.');
    } catch {
      setError('Erreur de chargement du dashboard.');
    } finally {
      setLoading(false);
    }
  };

  const updateStatut = async (id: string, statut: StatutReservation) => {
    setUpdatingId(id);
    try {
      await apiRequest(`/reservations/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ statut }),
      });
      setReservations(prev => prev.map(r => r.id === id ? { ...r, statut } : r));
    } catch {
      alert('Erreur lors de la mise à jour du statut');
    } finally {
      setUpdatingId(null);
    }
  };

  const reservationsFiltrees = reservations.filter(r => {
    const matchStatut = filtreStatut === 'toutes' || r.statut === filtreStatut;
    const matchRech = r.restaurantNom?.toLowerCase().includes(recherche.toLowerCase()) ||
      r.nom?.toLowerCase().includes(recherche.toLowerCase()) ||
      r.email?.toLowerCase().includes(recherche.toLowerCase());
    return matchStatut && matchRech;
  });

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header */}
      <div className="bg-stone-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <LayoutDashboard className="w-5 h-5 text-amber-400" />
                <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Administration</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-playfair font-bold text-white">
                Dashboard
              </h1>
              <p className="text-gray-400 mt-1">
                Bonjour, <span className="text-amber-400 font-semibold">{user?.prenom} {user?.nom}</span> — {user?.role}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={`${backendUrl}/api/docs`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2.5 rounded-xl text-sm transition-all border border-white/20"
              >
                <ExternalLink className="w-4 h-4" />
                API Docs
              </a>
              <button
                onClick={loadAll}
                disabled={loading}
                className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-900 font-semibold px-4 py-2.5 rounded-xl text-sm transition-all"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Actualiser
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {loading && !stats ? (
          <div className="flex items-center justify-center py-32">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-gray-500">Chargement du dashboard…</p>
            </div>
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard
                icon={<UtensilsCrossed className="w-6 h-6" />}
                label="Restaurants"
                value={stats?.restaurants ?? 0}
                sub={`${stats?.availableRestaurants ?? 0} disponibles`}
                color="amber"
              />
              <StatCard
                icon={<CalendarCheck className="w-6 h-6" />}
                label="Réservations"
                value={stats?.reservations ?? 0}
                sub="Au total"
                color="green"
              />
              <StatCard
                icon={<Clock className="w-6 h-6" />}
                label="En attente"
                value={stats?.pendingReservations ?? 0}
                sub="À traiter"
                color="orange"
              />
              {stats?.topRestaurant && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="bg-purple-100 p-2 rounded-xl">
                      <Star className="w-5 h-5 text-purple-600" />
                    </div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Top Restaurant</p>
                  </div>
                  <p className="font-playfair font-bold text-stone-800 leading-tight">{stats.topRestaurant.nom}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-semibold text-gray-700">{stats.topRestaurant.note}</span>
                    <span className="text-xs text-gray-400">({stats.topRestaurant.nbAvis} avis)</span>
                  </div>
                </div>
              )}
            </div>

            {/* Météo */}
            {weather && (
              <div className="bg-gradient-to-r from-stone-800 to-stone-700 rounded-2xl p-6 mb-8 text-white">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Cloud className="w-4 h-4 text-amber-400" />
                      <span className="text-xs text-gray-400 uppercase tracking-widest">Météo</span>
                    </div>
                    <h3 className="text-lg font-playfair font-bold">
                      {weather.city}, {weather.country}
                    </h3>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-4xl mb-1">
                        {weatherIcons[weather.current.weatherCode] ?? '🌡️'}
                      </div>
                      <p className="text-3xl font-bold">
                        {weather.current.temperature}{weather.current.unit}
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Thermometer className="w-4 h-4 text-amber-400" />
                        Ressenti : {weather.current.feelsLike}{weather.current.unit}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Wind className="w-4 h-4 text-amber-400" />
                        Vent : {weather.current.windSpeed} km/h
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <TrendingUp className="w-4 h-4 text-amber-400" />
                        Min {weather.forecast.min}° / Max {weather.forecast.max}{weather.forecast.unit}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Réservations Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-playfair font-bold text-stone-800">Gestion des Réservations</h2>
                    <p className="text-sm text-gray-400 mt-0.5">{reservationsFiltrees.length} réservation(s) affichée(s)</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    {/* Search */}
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={recherche}
                        onChange={e => setRecherche(e.target.value)}
                        placeholder="Rechercher…"
                        className="pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 w-full sm:w-56"
                      />
                    </div>
                    {/* Filter */}
                    <div className="relative">
                      <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <select
                        value={filtreStatut}
                        onChange={e => setFiltreStatut(e.target.value as StatutReservation | 'toutes')}
                        className="pl-9 pr-8 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 appearance-none bg-white"
                      >
                        <option value="toutes">Tous les statuts</option>
                        <option value="en_attente">En attente</option>
                        <option value="confirmee">Confirmées</option>
                        <option value="annulee">Annulées</option>
                      </select>
                      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                {reservationsFiltrees.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="text-5xl mb-3">📋</div>
                    <p className="text-gray-500 font-medium">Aucune réservation trouvée</p>
                  </div>
                ) : (
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-100">
                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-6 py-3">Client</th>
                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">Restaurant</th>
                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">Date & Heure</th>
                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">Personnes</th>
                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">Statut</th>
                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {reservationsFiltrees.map(r => {
                        const config = statutConfig[r.statut];
                        return (
                          <tr key={r.id} className="hover:bg-gray-50/50 transition-colors">
                            <td className="px-6 py-4">
                              <p className="font-medium text-stone-800 text-sm">{r.prenom} {r.nom}</p>
                              <p className="text-xs text-gray-400">{r.email}</p>
                              <p className="text-xs text-gray-400">{r.telephone}</p>
                            </td>
                            <td className="px-4 py-4">
                              <p className="text-sm font-medium text-stone-700">{r.restaurantNom}</p>
                            </td>
                            <td className="px-4 py-4">
                              <p className="text-sm text-stone-700">{r.date}</p>
                              <p className="text-xs text-gray-400">{r.heure}</p>
                            </td>
                            <td className="px-4 py-4">
                              <span className="text-sm font-semibold text-stone-700">{r.nombrePersonnes}</span>
                            </td>
                            <td className="px-4 py-4">
                              <span className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border w-fit ${config.couleur}`}>
                                {config.icon}
                                {config.label}
                              </span>
                            </td>
                            <td className="px-4 py-4">
                              <div className="flex items-center gap-1.5">
                                {r.statut !== 'confirmee' && (
                                  <button
                                    onClick={() => updateStatut(r.id, StatutReservation.CONFIRMEE)}
                                    disabled={updatingId === r.id}
                                    className="text-xs bg-green-100 hover:bg-green-200 text-green-700 px-2.5 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                                  >
                                    ✓ Confirmer
                                  </button>
                                )}
                                {r.statut !== 'annulee' && (
                                  <button
                                    onClick={() => updateStatut(r.id, StatutReservation.ANNULEE)}
                                    disabled={updatingId === r.id}
                                    className="text-xs bg-red-100 hover:bg-red-200 text-red-600 px-2.5 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                                  >
                                    ✗ Annuler
                                  </button>
                                )}
                                {updatingId === r.id && (
                                  <span className="w-4 h-4 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/* StatCard Component */
const StatCard = ({
  icon,
  label,
  value,
  sub,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  sub: string;
  color: 'amber' | 'green' | 'orange';
}) => {
  const colorMap = {
    amber: 'bg-amber-100 text-amber-600',
    green: 'bg-green-100 text-green-600',
    orange: 'bg-orange-100 text-orange-600',
  };
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex items-center gap-2 mb-3">
        <div className={`p-2 rounded-xl ${colorMap[color]}`}>{icon}</div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</p>
      </div>
      <p className="text-3xl font-bold text-stone-800">{value}</p>
      <p className="text-xs text-gray-400 mt-1">{sub}</p>
    </div>
  );
};

export default Dashboard;
