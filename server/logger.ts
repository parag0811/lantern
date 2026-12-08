import "server-only"
import { env } from "@/server/env";
import pino , {type Logger } from "pino";

export const logger : Logger = 
    env.NODE_ENV === 'production' 
    ? pino({
        level : 'info',
    })
    : pino({
        level : 'debug',
        transport : {
            target : 'pino-pretty',
            options : {colorize : true}
        }
    })