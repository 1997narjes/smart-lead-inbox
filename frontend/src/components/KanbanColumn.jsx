import LeadCard from "./LeadCard";

const COLUMN_STYLES = {
  nouveau: "border-blue-400",
  en_cours: "border-yellow-400",
  resolu: "border-green-400",
};

export default function KanbanColumn({ title, status, leads, onCardClick, onMove }) {
  const filteredLeads = leads.filter((lead) => lead.status === status);

  return (
    <div className="flex-1 min-w-[280px]">
      <div className={`bg-gray-50 rounded-lg p-3 border-t-4 ${COLUMN_STYLES[status]}`}>
        <h2 className="font-bold text-gray-700 mb-3 flex justify-between">
          {title}
          <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full">
            {filteredLeads.length}
          </span>
        </h2>

        <div className="min-h-[200px]">
          {filteredLeads.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">Aucun message</p>
          ) : (
            filteredLeads.map((lead) => (
              <LeadCard key={lead._id} lead={lead} onClick={onCardClick} onMove={onMove} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}