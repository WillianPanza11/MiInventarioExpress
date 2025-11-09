const mongoose = require('mongoose');

console.log('═══════════════════════════════════════════════');
console.log('   🔍 PROBANDO CONEXIÓN A MONGODB');
console.log('═══════════════════════════════════════════════\n');

const uri = 'mongodb://localhost:27017/inventario';

console.log(`Intentando conectar a: ${uri}`);
console.log('Esperando 5 segundos...\n');

mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000
})
.then(() => {
  console.log('✅ ¡ÉXITO! MongoDB conectado correctamente\n');
  console.log('Detalles de la conexión:');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`📦 Base de datos: ${mongoose.connection.name}`);
  console.log(`🖥️  Host: ${mongoose.connection.host}`);
  console.log(`🔌 Puerto: ${mongoose.connection.port}`);
  console.log(`✅ Estado: Conectado`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  console.log('🎉 ¡Todo está funcionando! Puedes ejecutar tu aplicación con: npm start\n');
  
  mongoose.connection.close();
  process.exit(0);
})
.catch((err) => {
  console.error('❌ ERROR: No se pudo conectar a MongoDB\n');
  console.error('Detalles del error:');
  console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.error(err.message);
  console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  
  console.log('💡 POSIBLES SOLUCIONES:');
  console.log('1. Reinicia MongoDB:');
  console.log('   net stop MongoDB');
  console.log('   net start MongoDB\n');
  
  console.log('2. Verifica que MongoDB esté escuchando en el puerto 27017:');
  console.log('   netstat -ano | findstr :27017\n');
  
  console.log('3. Revisa el archivo de configuración de MongoDB:');
  console.log('   C:\\Program Files\\MongoDB\\Server\\7.0\\bin\\mongod.cfg\n');
  
  console.log('4. O usa MongoDB Atlas (gratis):');
  console.log('   https://www.mongodb.com/cloud/atlas/register\n');
  
  process.exit(1);
});