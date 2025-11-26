interface CodePreviewProps {
    code: string;
}

export function CodePreview({ code }: CodePreviewProps) {
    return (
        <div className="my-4 rounded-md bg-secondary/50 p-4">
            <pre className="overflow-x-auto text-sm text-foreground/80">
                <code>{code.trim()}</code>
            </pre>
        </div>
    );
}
