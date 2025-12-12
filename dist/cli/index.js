"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const auth_1 = require("./commands/auth");
const quote_1 = require("./commands/quote");
const news_1 = require("./commands/news");
const help_types_1 = require("./commands/help-types");
const program = new commander_1.Command();
program
    .name('tachibana')
    .description('Tachibana Securities CLI Tool')
    .version('1.0.0');
program.addCommand((0, auth_1.AuthCommand)());
program.addCommand((0, quote_1.QuoteCommand)());
program.addCommand((0, news_1.NewsCommand)());
program.addCommand((0, help_types_1.HelpTypesCommand)());
program.parse(process.argv);
