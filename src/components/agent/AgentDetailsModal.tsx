'use client';

import { useRouter } from 'next/navigation';
import { Modal, Button } from 'antd';
import { HiFolder, HiBriefcase, HiLightningBolt, HiX, HiCheckCircle } from 'react-icons/hi';
import { useDashboardStore } from '@/src/store/dashboardStore';
import { AGENTS_MOCK } from '@/src/data/mockData';

export default function AgentDetailsModal() {
  const router = useRouter();
  const { selectedAgentId, closeAgentModal } = useDashboardStore();

  const agent = AGENTS_MOCK.find((a) => a.id === selectedAgentId);

  const handleStartChat = () => {
    if (agent) {
      closeAgentModal();
      router.push(`/dashboard/chat/${agent.id}`);
    }
  };

  const getIcon = () => {
    if (!agent) return HiFolder;
    switch (agent.iconType) {
      case 'folder':
        return HiFolder;
      case 'briefcase':
        return HiBriefcase;
      case 'ai':
        return HiLightningBolt;
      default:
        return HiFolder;
    }
  };

  const IconComponent = getIcon();

  return (
    <Modal
      open={!!selectedAgentId}
      onCancel={closeAgentModal}
      footer={null}
      closeIcon={<HiX className="w-6 h-6 text-[#64748b]" />}
      centered
      width={1000}
      className="agent-modal"
      styles={{
        content: {
          borderRadius: '24px',
          overflow: 'hidden',
          padding: 0,
        },
        body: {
          padding: 0,
          height: '100%',
        },
      }}
      style={{ top: 0 }}
    >
      {agent && (
        <div className="flex flex-col md:flex-row-reverse bg-white h-full md:h-auto">
          <div className="md:w-1/3 bg-gradient-to-br from-[#E7EEFF]/50 to-[#E7EEFF] flex items-center justify-center p-8 md:p-12">
            <div className="flex items-center justify-center w-32 h-32 md:w-40 md:h-40 rounded-full bg-white/50 backdrop-blur-sm">
              <IconComponent className="w-16 h-16 md:w-20 md:h-20 text-[#0b2d87]" />
            </div>
          </div>

          <div className="md:w-2/3 p-8 md:p-12 flex flex-col pb-24 md:pb-12">
            <div className="flex-1">
              <div className="inline-block px-4 py-1.5 rounded-full bg-[#E7EEFF] mb-4">
                <span className="text-sm font-medium text-[#0b2d87]">
                  {agent.category}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-[#1e293b] mb-4 text-right">
                {agent.name}
              </h2>

              <p className="text-base text-[#64748b] leading-relaxed mb-6 text-right">
                {agent.extendedDescription}
              </p>

              <div className="mb-8">
                <h3 className="text-base font-semibold text-[#1e293b] mb-4 text-right">
                  ویژگی‌های کلیدی
                </h3>
                <div className="space-y-3">
                  {agent.keyFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex-1 text-right">
                        <p className="text-[#64748b]">{feature}</p>
                      </div>
                      <HiCheckCircle className="w-5 h-5 text-[#0b2d87] mt-0.5 flex-shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="fixed md:static bottom-0 left-0 right-0 p-6 md:p-0 bg-white md:bg-transparent border-t md:border-t-0 border-[#64748b]/10 md:flex md:justify-start">
              <Button
                type="primary"
                size="large"
                onClick={handleStartChat}
                className="
                  !w-full md:!w-auto
                  !px-8 !py-3 !rounded-2xl
                  !font-medium
                  !transition-all !duration-300 !ease-in-out
                  hover:!shadow-lg
                "
              >
                شروع گفتگو
              </Button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}


