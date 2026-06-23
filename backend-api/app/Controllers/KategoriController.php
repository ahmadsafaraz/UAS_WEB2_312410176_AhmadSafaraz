<?php

namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;
use App\Models\KategoriModel;

class KategoriController extends ResourceController
{
    protected $format = 'json';

    public function index()
    {
        $model = new KategoriModel();
        return $this->respond([
            'status' => 200,
            'data'   => $model->findAll()
        ]);
    }

    public function show($id = null)
    {
        $model = new KategoriModel();
        $data  = $model->find($id);
        if (!$data) {
            return $this->respond([
                'status'  => 404,
                'message' => 'Kategori tidak ditemukan.'
            ], 404);
        }
        return $this->respond(['status' => 200, 'data' => $data]);
    }

    public function create()
    {
        $model = new KategoriModel();
        $json  = $this->request->getJSON();

        $nama      = $json->nama_kategori ?? null;
        $deskripsi = $json->deskripsi     ?? '';

        if (!$nama) {
            return $this->respond([
                'status'  => 400,
                'message' => 'Nama kategori wajib diisi.'
            ], 400);
        }

        $model->insert([
            'nama_kategori' => $nama,
            'deskripsi'     => $deskripsi,
        ]);

        return $this->respond([
            'status'  => 201,
            'message' => 'Kategori berhasil ditambahkan.'
        ], 201);
    }

    public function update($id = null)
    {
        $model = new KategoriModel();
        $data  = $model->find($id);

        if (!$data) {
            return $this->respond([
                'status'  => 404,
                'message' => 'Kategori tidak ditemukan.'
            ], 404);
        }

        $json = $this->request->getJSON();

        $model->update($id, [
            'nama_kategori' => $json->nama_kategori ?? $data['nama_kategori'],
            'deskripsi'     => $json->deskripsi     ?? $data['deskripsi'],
        ]);

        return $this->respond([
            'status'  => 200,
            'message' => 'Kategori berhasil diperbarui.'
        ]);
    }

    public function delete($id = null)
    {
        $model = new KategoriModel();
        $data  = $model->find($id);

        if (!$data) {
            return $this->respond([
                'status'  => 404,
                'message' => 'Kategori tidak ditemukan.'
            ], 404);
        }

        $model->delete($id);
        return $this->respond([
            'status'  => 200,
            'message' => 'Kategori berhasil dihapus.'
        ]);
    }
}