$(function() {

    const baseurl = 'http://localhost/phpmvc/public';

    // 🔥 tombol tambah
    $('.tombolTambahData').on('click', function() {
        console.log('klik tambah');

        $('#judulModal').html('Tambah Data Mahasiswa');
        $('#tombolSubmit').html('Tambah Data');
        $('#formMahasiswa').attr('action', baseurl + '/mahasiswa/tambah');

        $('#id').val('');
        $('#nama').val('');
        $('#nrp').val('');
        $('#email').val('');
        $('#jurusan').val('');
    });


    // 🔥 tombol ubah
    $('.tampilModalUbah').on('click', function() {

        console.log('klik ubah'); // DEBUG

        $('#judulModal').html('Ubah Data Mahasiswa');
        $('#tombolSubmit').html('Ubah Data');
        $('#formMahasiswa').attr('action', baseurl + '/mahasiswa/ubah');

        const id = $(this).data('id');
        console.log('ID:', id); // DEBUG

        $.ajax({
            url: baseurl + '/mahasiswa/getubah',
            type: 'POST',
            data: { id: id },
            dataType: 'json',

            success: function(data) {
                console.log('DATA:', data); // 🔥 WAJIB LIHAT INI

                $('#nama').val(data.nama);
                $('#nrp').val(data.nrp);
                $('#email').val(data.email);
                $('#jurusan').val(data.jurusan);
                $('#id').val(data.id);
            },

            error: function(xhr) {
                console.log('ERROR:', xhr.responseText); // DEBUG ERROR
            }
        });

    });

});