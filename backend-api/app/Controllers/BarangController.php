<?php

namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;
use App\Models\BarangModel;

class BarangController extends ResourceController
{
    protected $format = 'json';

    public function index()
    {
        $db   = \Config\Database::connect();
        $data = $db->table('barang b')
            ->select('b.*, k.nama_kategori, s.nama_supplier')
            ->join('kategori k', 'k.id = b.id_kategori', 'left')
            ->join('supplier s', 's.id = b.id_supplier', 'left')
            ->get()->getResultArray();

        return $this->respond(['status' => 200, 'data' => $data]);
    }

    public function show($id = null)
    {
        $model = new BarangModel();
        $data  = $model->find($id);
        if (!$data) {
            return $this->respond(['status' => 404, 'message' => 'Barang tidak ditemukan.'], 404);
        }
        return $this->respond(['status' => 200, 'data' => $data]);
    }

    public function create()
    {
        $model = new BarangModel();
        $json  = $this->request->getJSON();

        if (!$json) {
            return $this->respond(['status' => 400, 'message' => 'Data tidak valid.'], 400);
        }

        $kode = $json->kode_barang ?? null;
        $nama = $json->nama_barang ?? null;

        if (!$kode || !$nama) {
            return $this->respond(['status' => 400, 'message' => 'Kode dan nama barang wajib diisi.'], 400);
        }

        $id_kategori = !empty($json->id_kategori) ? (int)$json->id_kategori : null;
        $id_supplier = !empty($json->id_supplier) ? (int)$json->id_supplier : null;

        $model->insert([
            'kode_barang' => $kode,
            'nama_barang' => $nama,
            'stok'        => $json->stok  ?? 0,
            'harga'       => $json->harga ?? 0,
            'id_kategori' => $id_kategori,
            'id_supplier' => $id_supplier,
        ]);

        return $this->respond(['status' => 201, 'message' => 'Barang berhasil ditambahkan.'], 201);
    }

    public function update($id = null)
    {
        $model = new BarangModel();
        $data  = $model->find($id);

        if (!$data) {
            return $this->respond(['status' => 404, 'message' => 'Barang tidak ditemukan.'], 404);
        }

        $json = $this->request->getJSON();

        $id_kategori = !empty($json->id_kategori) ? (int)$json->id_kategori : null;
        $id_supplier = !empty($json->id_supplier) ? (int)$json->id_supplier : null;

        $model->update($id, [
            'kode_barang' => $json->kode_barang ?? $data['kode_barang'],
            'nama_barang' => $json->nama_barang ?? $data['nama_barang'],
            'stok'        => $json->stok        ?? $data['stok'],
            'harga'       => $json->harga       ?? $data['harga'],
            'id_kategori' => $id_kategori,
            'id_supplier' => $id_supplier,
        ]);

        return $this->respond(['status' => 200, 'message' => 'Barang berhasil diperbarui.']);
    }

    public function delete($id = null)
    {
        $model = new BarangModel();
        $data  = $model->find($id);

        if (!$data) {
            return $this->respond(['status' => 404, 'message' => 'Barang tidak ditemukan.'], 404);
        }

        $model->delete($id);
        return $this->respond(['status' => 200, 'message' => 'Barang berhasil dihapus.']);
    }
}