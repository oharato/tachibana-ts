
import { Command } from 'commander';
import { AuthCommand } from './commands/auth';
import { QuoteCommand } from './commands/quote';
import { NewsCommand } from './commands/news';
import { HelpTypesCommand } from './commands/help-types';


const program = new Command();

program
  .name('tachibana')
  .description('Tachibana Securities CLI Tool')
  .version('1.0.0');

program.addCommand(AuthCommand());
program.addCommand(QuoteCommand());
program.addCommand(NewsCommand());
program.addCommand(HelpTypesCommand());

program.parse(process.argv);
