// import { TypedRequestBody } from '#@types/express/index.js';
// import { BaseController } from '#controllers/base.controller.js';
// import { CompanyService } from '#services/company.service.js';
// import { DriverService } from '#services/driver.service.js';
// import { UserService } from '#services/user.service.js';
// import { AppError } from '#utils/appError.js';
// import { ErrorCode } from '#utils/errorCodes.js';
// import { Driver, User } from '@prisma/client';
// import bcrypt from 'bcryptjs';
// import { NextFunction, Response } from 'express';
// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();

// export class DriverController extends BaseController {
//   constructor(
//     private driverService: DriverService,
//     private userService: UserService,
//     private companyService: CompanyService,
//   ) {
//     super();
//   }

//   createDriver = async (
//     req: TypedRequestBody<{
//       data: Omit<
//         Driver & User,
//         'createdAt' | 'employeeID' | 'id' | 'passwordHash' | 'updatedAt'
//       > & { password: string };
//     }>,
//     res: Response,
//     next: NextFunction,
//   ): Promise<void> => {
//     await this.handleRequest(req, res, next, async () => {
//       if (!req.user.companyId) {
//         throw new AppError(
//           ErrorCode.UNAUTHORIZED,
//           true,
//           'Company id not found',
//           undefined,
//           401,
//         );
//       }

//       const result = prisma.$transaction(async (tx) => {
//         const getCompany = await this.companyService.getCompanyById(
//           req.user.companyId,
//         );

//         const hashedPassword = await bcrypt.hash(req.body.data.password, 12);

//         if (!hashedPassword) {
//           throw new AppError(
//             ErrorCode.MISSING_REQUIRED_FIELD,
//             true,
//             'Password not found',
//             undefined,
//             422,
//           );
//         }

//         const companyID = req.user.companyId;
//         const userData = {
//           companyID,
//           email: req.body.data.email,
//           firstName: req.body.data.firstName,
//           image: req.body.data.image,
//           lastName: req.body.data.lastName,
//           passwordHash: hashedPassword,
//           phone: req.body.data.phone,
//           roleId: req.body.data.roleId,
//         };

//         const user = await this.userService.createUser(userData);

//         // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
//         const employeeID = `${getCompany.prefix}${user.id.toString().padStart(5, '0')}`;

//         const driverData = {
//           abstractFilePath: req.body.data.abstractFilePath,
//           companyID,
//           currentStatus: req.body.data.currentStatus,
//           currentVehicleID: req.body.data.currentVehicleID,
//           employeeID,
//           hireDate: req.body.data.hireDate,
//           licenseClass: req.body.data.licenseClass,
//           licenseExpiry: req.body.data.licenseExpiry,
//           licenseNumber: req.body.data.licenseNumber,
//           sinExpiry: req.body.data.sinExpiry,
//           sinNumber: req.body.data.sinNumber,
//           terminalId: req.body.data.terminalId,
//           userID: user.id,
//         };

//         return await this.driverService.createDriver(driverData);
//       });
//     });
//   };
// }
