<?php

namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;
use App\Models\SupplierModel;

class SupplierController extends ResourceController
{
    protected $format = 'json';

    public function index()
    {
        $model = new SupplierModel();
        return $this->respond([
            'status' => 200,
            'data'   => $model->findAll()
        ]);
    }

    public function show($id = null)
    {
        $model = new SupplierModel();
        $data  = $model->find($id);
        if (!$data) {
            return $this->respond([
                'status'  => 404,
                'message' => 'Supplier tidak ditemukan.'
            ], 404);
        }
        return $this->respond(['status' => 200, 'data' => $data]);
    }

    public function create()
    {
        $model = new SupplierModel();
        $json  = $this->request->getJSON();

        $nama = $json->nama_supplier ?? null;

        if (!$nama) {
            return $this->respond([
                'status'  => 400,
                'message' => 'Nama supplier wajib diisi.'
            ], 400);
        }

        $model->insert([
            'nama_supplier' => $nama,
            'alamat'        => $json->alamat  ?? '',
            'telepon'       => $json->telepon ?? '',
        ]);

        return $this->respond([
            'status'  => 201,
            'message' => 'Supplier berhasil ditambahkan.'
        ], 201);
    }

    public function update($id = null)
    {
        $model = new SupplierModel();
        $data  = $model->find($id);

        if (!$data) {
            return $this->respond([
                'status'  => 404,
                'message' => 'Supplier tidak ditemukan.'
            ], 404);
        }

        $json = $this->request->getJSON();

        $model->update($id, [
            'nama_supplier' => $json->nama_supplier ?? $data['nama_supplier'],
            'alamat'        => $json->alamat        ?? $data['alamat'],
            'telepon'       => $json->telepon       ?? $data['telepon'],
        ]);

        return $this->respond([
            'status'  => 200,
            'message' => 'Supplier berhasil diperbarui.'
        ]);
    }

    public function delete($id = null)
    {
        $model = new SupplierModel();
        $data  = $model->find($id);

        if (!$data) {
            return $this->respond([
                'status'  => 404,
                'message' => 'Supplier tidak ditemukan.'
            ], 404);
        }

        $model->delete($id);
        return $this->respond([
            'status'  => 200,
            'message' => 'Supplier berhasil dihapus.'
        ]);
    }
}