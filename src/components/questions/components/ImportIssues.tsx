import { useState } from 'react';
import { Chevron } from '@/components/ui/Chevron';
import { formatIssue } from '@/utils/formatIssue';
import type { ParseIssue } from '@/types/quiz';

interface ImportIssuesProps {
    issues: ParseIssue[];
}

/**
 * Collapsible warning with rows the CSV parser skipped.
 */
export const ImportIssues = ({ issues }: ImportIssuesProps) => {
    const [open, setOpen] = useState(false);

    return (
        <div className="shrink-0 border-b border-border bg-warning/10">
            <button
                type="button"
                onClick={() => setOpen((current) => !current)}
                aria-expanded={open}
                className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-left text-[11px] text-warning"
            >
                <span className="size-2 shrink-0 rounded-full bg-warning" />
                <span className="flex-1">
                    {issues.length} import {issues.length === 1 ? 'problem' : 'problems'}
                </span>
                <Chevron open={open} />
            </button>

            {open && (
                <ul className="space-y-1 px-3 pb-2 pl-7 text-[11px] text-muted">
                    {issues.map((issue, index) => (
                        <li key={index}>{formatIssue(issue)}</li>
                    ))}
                </ul>
            )}
        </div>
    );
};
