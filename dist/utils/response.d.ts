import { Response } from 'express';
export declare const success: (res: Response, data: any, message?: string, statusCode?: number) => Response<any, Record<string, any>>;
export declare const error: (res: Response, message?: string, statusCode?: number) => Response<any, Record<string, any>>;
//# sourceMappingURL=response.d.ts.map