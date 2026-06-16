const URGENCY_COLORS = {
  eleve: "bg-red-100 text-red-700 border-red-300",
  moyen: "bg-yellow-100 text-yellow-700 border-yellow-300",
  faible: "bg-green-100 text-green-700 border-green-300",
};

const SENTIMENT_EMOJI = {
  en_colere: "😡",
  frustre: "😕",
  neutre: "😐",
  satisfait: "😊",
};

export default function LeadCard({ lead, onClick, onMove }) {
  const urgencyStyle = URGENCY_COLORS[lead.urgency] || "bg-gray-100 text-gray-700 border-gray-300";

  return (
    <div
      onClick={() => onClick(lead)}
      className="bg-white rounded-lg shadow p-3 mb-3 cursor-pointer hover:shadow-md transition border border-gray-200"
    >
      <div className="flex justify-between items-start mb-2">
        <span className="font-semibold text-gray-800">{lead.customerName}</span>
        <span className="text-lg">{SENTIMENT_EMOJI[lead.sentiment] || "⏳"}</span>
      </div>

      <p className="text-sm text-gray-600 mb-2 line-clamp-2">{lead.message}</p>

      <div className="flex flex-wrap gap-1 mb-2">
        {lead.requestType && lead.requestType !== "non analysé" && (
          <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700 border border-blue-300">
            {lead.requestType}
          </span>
        )}
        {lead.urgency && lead.urgency !== "non analysé" && (
          <span className={`text-xs px-2 py-1 rounded border ${urgencyStyle}`}>
            urgence: {lead.urgency}
          </span>
        )}
      </div>

      {lead.requestType === "non analysé" && (
        <p className="text-xs text-gray-400 italic">⏳ Analyse IA en cours...</p>
      )}

      {/* Boutons pour changer de colonne */}
      <div className="flex gap-2 mt-2 pt-2 border-t border-gray-100">
        {lead.status !== "nouveau" && (
          <button
            onClick={(e) => { e.stopPropagation(); onMove(lead._id, "nouveau"); }}
            className="text-xs text-gray-500 hover:text-blue-600"
          >
            ← Nouveau
          </button>
        )}
        {lead.status !== "en_cours" && (
          <button
            onClick={(e) => { e.stopPropagation(); onMove(lead._id, "en_cours"); }}
            className="text-xs text-gray-500 hover:text-yellow-600"
          >
            En cours →
          </button>
        )}
        {lead.status !== "resolu" && (
          <button
            onClick={(e) => { e.stopPropagation(); onMove(lead._id, "resolu"); }}
            className="text-xs text-gray-500 hover:text-green-600"
          >
            Résolu →
          </button>
        )}
      </div>
    </div>
  );
}