import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IoArrowBack } from 'react-icons/io5';
import { AiOutlineDashboard } from 'react-icons/ai';

/**
 * AdminPageHeader — reusable back button + breadcrumb for admin sub-pages
 *
 * @param {string}          title     - Page title shown in the heading
 * @param {string}          subtitle  - Small grey description line
 * @param {boolean}         showBack  - Show back button (default true)
 * @param {string}          backLabel - Text on the back button
 * @param {string}          backPath  - Absolute path to navigate to (e.g. "/admin/userlist")
 * @param {React.ReactNode} actions   - Optional right-side buttons
 */
export const AdminPageHeader = ({
  title,
  subtitle,
  showBack = true,
  backLabel = "Dashboard",
  backPath = "/admin/",
  actions,
}) => {
  const navigate = useNavigate();

  /* Always use absolute paths — relative paths break from nested pages */
  const resolvedPath = backPath.startsWith("/") ? backPath : `/admin/${backPath}`;

  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-6">
      <div className="flex items-start gap-3">
        {showBack && (
          <button
            onClick={() => navigate(resolvedPath)}
            title={`Back to ${backLabel}`}
            className="mt-0.5 flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8E8E8] bg-white text-sm font-medium text-[#4A4A4A] hover:border-[#5DBE3A]/50 hover:bg-[#F0F9EB] hover:text-[#2D6B14] transition-all duration-200 shadow-sm shrink-0"
          >
            <IoArrowBack className="text-base" />
            <span className="hidden sm:inline">{backLabel}</span>
          </button>
        )}

        <div>
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-[#8A8A8A] mb-0.5 flex-wrap">
            <AiOutlineDashboard className="text-[#5DBE3A] shrink-0" />
            <span
              className="cursor-pointer hover:text-[#5DBE3A] transition-colors"
              onClick={() => navigate("/admin/")}
            >
              Dashboard
            </span>
            {backLabel !== "Dashboard" && (
              <>
                <span>/</span>
                <span
                  className="cursor-pointer hover:text-[#5DBE3A] transition-colors"
                  onClick={() => navigate(resolvedPath)}
                >
                  {backLabel}
                </span>
              </>
            )}
            {title && (
              <>
                <span>/</span>
                <span className="text-[#1A1A1A] font-medium">{title}</span>
              </>
            )}
          </div>

          <h1 className="text-xl font-bold text-[#1A1A1A]">{title}</h1>
          {subtitle && <p className="text-sm text-[#8A8A8A] mt-0.5">{subtitle}</p>}
        </div>
      </div>

      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
};
