import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
// TODO: Re-enable these feature modules once their source files exist.
// import { DogsModule } from './dogs/dogs.module';
// import { LittersModule } from './litters/litters.module';
// import { InquiriesModule } from './inquiries/inquiries.module';
// import { AuthModule } from './auth/auth.module';
// import { FilesModule } from './files/files.module';
import { ConfigModule } from '@nestjs/config'; // Import ConfigModule

@Module({
  imports: [
    // Load environment variables from .env file
    ConfigModule.forRoot({
      isGlobal: true, // Makes the config module available globally
    }),
    // DogsModule,
    // LittersModule,
    // InquiriesModule,
    // AuthModule,
    // FilesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
