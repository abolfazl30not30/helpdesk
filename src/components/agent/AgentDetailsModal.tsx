'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Modal, Button } from 'antd';
import { HiX, HiCheckCircle } from 'react-icons/hi';
import { useDashboardStore } from '@/src/store/dashboardStore';
import { useKnowledgeBasesList } from '@/src/hooks/knowledgeBases/useKnowledgeBases';
import { useCreateChat } from '@/src/hooks/chats/useChats';
import {
  AGENT_ICON_PATHS,
  deriveFeatureList,
  mapKnowledgeBaseToAgent,
} from '@/src/utils/agentMapping';

export default function AgentDetailsModal() {
  const router = useRouter();
  const { selectedAgentId, closeAgentModal } = useDashboardStore();
  const [isMobile, setIsMobile] = useState(false);
  const { data: knowledgeBases, isLoading } = useKnowledgeBasesList();
  const { mutateAsync: createChat, isPending: isCreating } = useCreateChat();

  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const agent = useMemo(() => {
    if (!selectedAgentId) return undefined;
    const kb = knowledgeBases?.find((item) => String(item.id) === selectedAgentId);
    if (kb) {
      return mapKnowledgeBaseToAgent(kb);
    }
    return undefined;
  }, [knowledgeBases, selectedAgentId]);

  const handleStartChat = async () => {
    const kbId = Number(agent?.id ?? selectedAgentId);
    if (!Number.isFinite(kbId)) return;
    try {
      const chat = await createChat({ knowledge_base_id: kbId });
      closeAgentModal();
      router.push(`/dashboard/chat/${chat.id}`);
    } catch {
      // Error is surfaced via toast in useCreateChat
    }
  };

  const featureList = agent ? deriveFeatureList(agent.description) : [];

  return (
    <Modal
      open={!!selectedAgentId}
      onCancel={closeAgentModal}
      footer={null}
      closable={false}
      centered={!isMobile}
      destroyOnHidden
      width={isMobile ? '100%' : 900}
      className="agent-modal"
      getContainer={false}
      styles={{
        mask: {
          backdropFilter: 'blur(8px)',
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
        },
        content: {
          borderRadius: isMobile ? '0' : '24px',
          overflow: 'hidden',
          padding: 0,
          maxHeight: isMobile ? '100vh' : '90vh',
          height: isMobile ? '100vh' : 'auto',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        },
        body: {
          padding: 0,
          height: '100%',
          overflow: 'auto',
        },
        wrapper: {
          overflow: 'hidden',
        },
      }}
      style={{ 
        top: isMobile ? 0 : undefined,
        margin: isMobile ? 0 : undefined,
        maxWidth: isMobile ? '100vw' : undefined,
        paddingBottom: 0,
      }}
    >
      {isLoading && (
        <div className="flex items-center justify-center py-16">
          <p className="text-sm text-[#475569]">در حال بارگذاری اطلاعات دستیار...</p>
        </div>
      )}
      {!isLoading && agent && (
        <div className="flex flex-col md:flex-row-reverse bg-white h-full min-h-full relative">
          {/* Custom Close Button - positioned absolute */}
          <button
            onClick={closeAgentModal}
            className="absolute top-4 left-4 z-50 flex items-center justify-center w-9 h-9 rounded-full bg-white/90 hover:bg-white transition-all duration-200 shadow-md hover:shadow-lg"
          >
            <HiX className="w-5 h-5 text-[#64748b]" />
          </button>

          {/* Animated Gradient Header with Icon/Logo */}
          <div 
            className="md:w-2/5 relative overflow-hidden flex items-center justify-center p-8 md:p-12 min-h-[200px] md:min-h-0 animate-gradient-shift"
            style={{
              background: 'linear-gradient(135deg, #0039b4 0%, #1e40af 25%, #3b82f6 50%, #0039b4 75%, #1e3a8a 100%)',
              backgroundSize: '400% 400%',
            }}
          >
            {/* Animated background overlay */}
            <div 
              className="absolute inset-0 opacity-30"
              style={{
                background: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(255,255,255,0.2) 0%, transparent 40%)',
              }}
            />
            
            {/* Glassmorphism Squircle with Logo/Icon */}
            <div className="relative z-10 flex items-center justify-center w-28 h-28 md:w-36 md:h-36 rounded-[42%] bg-white/20 backdrop-blur-md border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.15)]">
              <Image
                src={AGENT_ICON_PATHS[agent.iconType] ?? AGENT_ICON_PATHS.default}
                alt={agent.name}
                width={80}
                height={80}
                className="w-14 h-14 md:w-20 md:h-20 object-contain drop-shadow-lg"
              />
            </div>
          </div>

          {/* Content Section */}
          <div className="md:w-3/5 p-6 md:p-10 flex flex-col flex-1 overflow-auto">
            <div className="flex-1 pb-20 md:pb-0">
              {/* Category Badge - with margin top for close button space on mobile */}
              {/* Agent Name */}
              <h2 className="text-xl md:text-2xl font-bold text-[#1e293b] mb-3 text-right">
                {agent.name}
              </h2>

              {/* Description */}
              <p className="text-sm md:text-base text-[#64748b] leading-relaxed mb-6 text-right">
                {agent.description}
              </p>

              {/* Key Features */}
              {featureList.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm md:text-base font-semibold text-[#1e293b] mb-3 text-right">
                    نکات برجسته
                  </h3>
                  <div className="space-y-2.5" dir="rtl">
                    {featureList.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2.5">
                        <div className="flex items-center justify-center w-5 h-5 rounded-full bg-[#0039b4]/10 flex-shrink-0">
                          <HiCheckCircle className="w-3.5 h-3.5 text-[#0039b4]" />
                        </div>
                        <p className="text-sm text-[#64748b] flex-1">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Desktop Button */}
            <div className="hidden md:block">
              <Button
                type="primary"
                size="large"
                onClick={handleStartChat}
                loading={isCreating}
                disabled={isCreating}
                className="!px-8 !py-3 !h-auto !rounded-xl !font-medium !text-base !bg-[#0039b4] !border-[#0039b4] !transition-all !duration-300 !ease-out hover:!bg-[#002d8f] hover:!border-[#002d8f] hover:!shadow-[0_8px_24px_rgba(0,57,180,0.3)] active:!scale-[0.98]"
              >
                شروع گفتگو
              </Button>
            </div>
          </div>

          {/* Mobile Fixed Bottom Button */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-sm border-t border-[#e2e8f0] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] z-50">
            <Button
              type="primary"
              size="large"
              onClick={handleStartChat}
              loading={isCreating}
              disabled={isCreating}
              className="!w-full !py-3 !h-auto !rounded-xl !font-medium !text-base !bg-[#0039b4] !border-[#0039b4] !transition-all !duration-300 !ease-out hover:!bg-[#002d8f] hover:!border-[#002d8f] active:!scale-[0.98]"
            >
              شروع گفتگو
            </Button>
          </div>
        </div>
      )}
      {!isLoading && !agent && (
        <div className="p-6 text-center text-[#64748b]">
          اطلاعات این دستیار در دسترس نیست.
        </div>
      )}
    </Modal>
  );
}
