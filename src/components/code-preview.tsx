interface CodePreviewProps {
    code: string;
}

export function CodePreview({ code }: CodePreviewProps) {
    return (
        <div className="my-4 rounded-lg bg-secondary/30 dark:bg-black/20 border border-border">
            <div className="flex items-center gap-2 px-4 py-2 border-b border-border text-xs text-muted-foreground">
                <div className="h-3 w-3 rounded-full bg-red-500"></div>
                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                <div className="h-3 w-3 rounded-full bg-green-500"></div>
            </div>
            <pre className="overflow-x-auto p-4 text-sm text-foreground/80">
                <code className="font-code">{code.trim()}</code>
            </pre>
        </div>
    );
}