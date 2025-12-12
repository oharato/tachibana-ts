
import { Command } from 'commander';
import { Project } from 'ts-morph';
import path from 'path';

export function HelpTypesCommand() {
    const cmd = new Command('help-types');
    cmd.description('Generate Markdown documentation for SDK types');

    cmd.action(async () => {
        try {
            // Path to models.ts (relative to this file in src or dist)
            // Assuming we run from project root via tsgo or node
            const modelsPath = path.resolve(process.cwd(), 'src/sdk/lib/models.ts');

            const project = new Project();
            project.addSourceFileAtPath(modelsPath);

            const sourceFile = project.getSourceFileOrThrow(modelsPath);
            const interfaces = sourceFile.getInterfaces();

            console.log('# Tachibana SDK Data Models\n');

            for (const iface of interfaces) {
                const name = iface.getName();
                const jsDoc = iface.getJsDocs()[0]?.getDescription() || '';
                
                console.log(`## ${name}`);
                if (jsDoc) {
                    console.log(`${jsDoc}\n`);
                }

                console.log('| Property | Type | Description |');
                console.log('| --- | --- | --- |');

                for (const prop of iface.getProperties()) {
                    const propName = prop.getName();
                    // FAST: Get type from the syntax tree (AST) directly
                    // SLOW: prop.getType().getText() requires full type checking
                    const typeNode = prop.getTypeNode();
                    const propType = typeNode ? typeNode.getText() : 'any';

                    const propDoc = prop.getJsDocs()[0]?.getDescription().replace(/\n/g, ' ') || '';
                    
                    // Cleanup type text (remove import paths if any)
                    const cleanType = propType.replace(/import\(.*?\)\./g, '');

                    console.log(`| ${propName} | \`${cleanType}\` | ${propDoc} |`);
                }
                console.log('\n');
            }

        } catch (e) {
            console.error('Error generating type docs:', e);
            process.exit(1);
        }
    });

    return cmd;
}
