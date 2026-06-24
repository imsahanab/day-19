import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { CouchbaseModule } from './couchbase/couchbase.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    CouchbaseModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
