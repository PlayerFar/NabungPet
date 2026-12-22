
const supabase = require('./supabase');

async function testConnection() {
    const { data, error } = await supabase
        .from('profiles')
        .select('id')
        .limit(1);

    if (error) {
        console.log('Koneksi gagal:', error.message);
    } else {
        console.log('Koneksi Supabase berhasil!');
        console.log('Database dapat diakses.');
    }
}

testConnection();
