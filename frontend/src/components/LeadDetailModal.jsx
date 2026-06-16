export default function LeadDetailModal({ lead, onClose }) {
  if (!lead) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-lg font-bold">{lead.customerName}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>

        <div className="bg-gray-50 rounded p-3 mb-4">
          <p className="text-xs text-gray-500 mb-1">Message original</p>
          <p className="text-gray-800">{lead.message}</p>
        </div>

        {lead.requestType !== "non analysé" ? (
          <>
            <div className="grid grid-cols-3 gap-2 mb-4 text-center">
              <div className="bg-blue-50 rounded p-2">
                <p className="text-xs text-gray-500">Type</p>
                <p className="font-semibold text-sm">{lead.requestType}</p>
              </div>
              <div className="bg-yellow-50 rounded p-2">
                <p className="text-xs text-gray-500">Urgence</p>
                <p className="font-semibold text-sm">{lead.urgency}</p>
              </div>
              <div className="bg-purple-50 rounded p-2">
                <p className="text-xs text-gray-500">Sentiment</p>
                <p className="font-semibold text-sm">{lead.sentiment}</p>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-xs text-gray-500 mb-1">💡 Solution proposée</p>
              <p className="text-sm text-gray-800 bg-green-50 rounded p-2">
                {lead.suggestedSolution}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500 mb-1">✍️ Réponse rédigée par l'IA</p>
              <div className="text-sm text-gray-800 bg-blue-50 rounded p-3 whitespace-pre-wrap">
                {lead.draftResponse}
              </div>
            </div>
          </>
        ) : (
          <p className="text-sm text-gray-400 italic">⏳ Les agents IA analysent ce message...</p>
        )}
      </div>
    </div>
  );
}